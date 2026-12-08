package com.zzh.superlingfans.location;

import org.junit.Test;
import static org.junit.Assert.*;

public class LocationImuMathTest {
    private static final long OFFSET = 1_793_889_000_000L;
    private static long wall(long ns) { return OFFSET + ns / 1_000_000L; }
    private static void sample(LocationImuMath m, long ns, double bias, double yawRate, double tilt) {
        m.accel(ns, ns + 1_000_000L, wall(ns + 1_000_000L),
                Math.sin(tilt) * 9.80665, 0, Math.cos(tilt) * 9.80665);
        m.gyro(ns, ns + 2_000_000L, wall(ns + 2_000_000L), 2,
                Math.sin(tilt) * (bias - yawRate), 0, Math.cos(tilt) * (bias - yawRate));
    }
    private static long calibrate(LocationImuMath m, double tilt) {
        long ns = 1_000_000_000L;
        for (int i=0; i<301; i++, ns+=20_000_000L) {
            m.vehicle(ns / 1_000_000L, 0);
            sample(m, ns, 0.01, 0, tilt);
        }
        assertEquals("ready", m.snapshot(ns).state);
        return ns;
    }

    @Test public void calibratesBiasAndProjectsTiltWithClockwiseSign() {
        LocationImuMath m = new LocationImuMath();
        double tilt = Math.toRadians(31);
        long ns = calibrate(m, tilt);
        m.vehicle(ns/1_000_000L, 5);
        double start = m.snapshot(ns).angle;
        for (int i=0;i<50;i++,ns+=20_000_000L) sample(m, ns,0.01,0.1,tilt);
        LocationImuMath.Snapshot s = m.snapshot(ns);
        assertEquals("ready",s.state);
        assertEquals(0.1,s.rate,1e-8);
        assertEquals(0.099,s.angle-start,0.002);
        assertTrue(s.encode("12345-7000000").length() <= 90);
    }

    @Test public void stationaryBiasRefreshKeepsContinuousEpoch() {
        LocationImuMath m = new LocationImuMath();
        long ns = calibrate(m, 0);
        long epoch = m.snapshot(ns).epoch;
        for (int i=0; i<600; i++, ns+=20_000_000L) {
            m.vehicle(ns/1_000_000L, 0);
            sample(m, ns, 0.01, 0, 0);
        }
        assertEquals(epoch, m.snapshot(ns).epoch);
        assertEquals("ready", m.snapshot(ns).state);
        assertEquals(0, m.snapshot(ns).angle, 1e-8);
    }

    @Test public void continuousTwoHourDriveRetainsCalibrationAndTurnResponse() {
        LocationImuMath m = new LocationImuMath();
        long ns = calibrate(m, 0);
        long epoch = m.snapshot(ns).epoch;
        for (int i=0; i<360_000; i++, ns+=20_000_000L) {
            if (i%10==0) m.vehicle(ns/1_000_000L, 15);
            sample(m, ns, 0.01, 0.04, 0);
            if (i%30_000==0) assertEquals("ready", m.snapshot(ns+2_000_000L).state);
        }
        LocationImuMath.Snapshot s = m.snapshot(ns);
        assertEquals("ready", s.state);
        assertEquals(epoch, s.epoch);
        assertEquals(0.04, s.rate, 1e-8);
        assertEquals(288, s.angle, 0.002);
        assertTrue(s.turnTravel>287.99);
        assertTrue(s.encode("12345-123456789").length()<=90);
    }

    @Test public void changedBiasIsNotLearntWhileMovingButIsRefreshedAtNextStop() {
        LocationImuMath m = new LocationImuMath();
        long ns = calibrate(m, 0);
        long epoch = m.snapshot(ns).epoch;
        for (int i=0; i<1000; i++, ns+=20_000_000L) {
            m.vehicle(ns/1_000_000L, 15);
            sample(m, ns, 0.012, 0, 0);
        }
        assertEquals(-0.002, m.snapshot(ns).rate, 1e-8);
        for (int i=0; i<301; i++, ns+=20_000_000L) {
            m.vehicle(ns/1_000_000L, 0);
            sample(m, ns, 0.012, 0, 0);
        }
        assertEquals("ready", m.snapshot(ns).state);
        assertEquals(0, m.snapshot(ns).rate, 1e-8);
        assertEquals(epoch, m.snapshot(ns).epoch);
    }

    @Test public void newSessionAndSensorFailureRequireStationaryCalibration() {
        LocationImuMath calibratedMath = new LocationImuMath();
        long ns = calibrate(calibratedMath, 0);
        calibratedMath.unavailable("sensor_rejected");
        LocationImuMath newSession = new LocationImuMath();
        for (int i=0; i<301; i++, ns+=20_000_000L) {
            calibratedMath.vehicle(ns/1_000_000L, 15);
            newSession.vehicle(ns/1_000_000L, 15);
            sample(calibratedMath, ns, 0.01, 0.04, 0);
            sample(newSession, ns, 0.01, 0.04, 0);
        }
        assertNotEquals("ready", calibratedMath.snapshot(ns).state);
        assertNotEquals("ready", newSession.snapshot(ns).state);
        for (int i=0; i<301; i++, ns+=20_000_000L) {
            calibratedMath.vehicle(ns/1_000_000L, 0);
            newSession.vehicle(ns/1_000_000L, 0);
            sample(calibratedMath, ns, 0.01, 0, 0);
            sample(newSession, ns, 0.01, 0, 0);
        }
        assertEquals("ready", calibratedMath.snapshot(ns).state);
        assertEquals("ready", newSession.snapshot(ns).state);
    }

    @Test public void actualSampleGapBoundaryIsNotCalibrationAge() {
        for (long extra : new long[]{0, 20_000_000L}) {
            LocationImuMath m = new LocationImuMath();
            long ns = calibrate(m, 0);
            m.vehicle(ns/1_000_000L, 15);
            sample(m, ns, 0.01, 0, 0);
            ns += LocationImuMath.BIAS_MAX_SAMPLE_GAP_NS + extra;
            m.vehicle(ns/1_000_000L, 15);
            sample(m, ns, 0.01, 0, 0);
            if (extra==0) assertEquals("ready", m.snapshot(ns+2_000_000L).state);
            else {
                assertNotEquals("ready", m.snapshot(ns+2_000_000L).state);
                assertTrue(m.snapshot(ns+2_000_000L).info.contains("r=bias_sample_gap"));
            }
        }
    }

    @Test public void missingOneOrBothSensorsCannotPreserveBiasAfterLongGap() {
        for (int mode=0; mode<4; mode++) {
            LocationImuMath m = new LocationImuMath();
            long ns = calibrate(m, 0);
            m.vehicle(ns/1_000_000L, 15);
            sample(m, ns, 0.01, 0, 0);
            long end = ns + LocationImuMath.BIAS_MAX_SAMPLE_GAP_NS + 40_000_000L;
            if (mode==3) {
                // 先短时reset，gyroAt被清零，不能因此忘记最后可信采样时间。
                m.gyro(ns-200_000_000L, ns+2_000_000L, wall(ns+2_000_000L), 2, 0, 0, 0.01);
            }
            for (long t=ns+20_000_000L; t<end; t+=20_000_000L) {
                m.vehicle(t/1_000_000L, 15);
                if (mode==1) m.accel(t,t+1_000_000L,wall(t+1_000_000L),0,0,9.80665);
                if (mode==2) m.gyro(t,t+2_000_000L,wall(t+2_000_000L),2,0,0,0.01);
            }
            ns=end;
            m.vehicle(ns/1_000_000L,15);
            sample(m,ns,0.01,0,0);
            assertNotEquals("mode="+mode,"ready",m.snapshot(ns+2_000_000L).state);
            for (int i=0;i<301;i++,ns+=20_000_000L) {
                m.vehicle(ns/1_000_000L,0);
                sample(m,ns,0.01,0,0);
            }
            assertEquals("mode="+mode,"ready",m.snapshot(ns).state);
        }
    }

    @Test public void seriousInputFaultsCannotRecoverCalibrationWhileMoving() {
        for (int fault=0;fault<4;fault++) {
            LocationImuMath m=new LocationImuMath();
            long ns=calibrate(m,0);
            m.vehicle(ns/1_000_000L,15);
            if(fault==0) m.gyro(ns,ns+2_000_000L,wall(ns+2_000_000L)+1000,2,0,0,0.01);
            if(fault==1) m.gyro(ns-40_000_000L,ns+2_000_000L,wall(ns+2_000_000L),2,0,0,0.01);
            if(fault==2) m.gyro(ns,ns+2_000_000L,wall(ns+2_000_000L),2,Double.NaN,0,0.01);
            if(fault==3) m.gyro(wall(ns)*1000,ns+2_000_000L,wall(ns+2_000_000L),2,0,0,0.01);
            for(int i=0;i<301;i++,ns+=20_000_000L) {
                m.vehicle(ns/1_000_000L,15);
                sample(m,ns,0.01,0.04,0);
            }
            assertNotEquals("fault="+fault,"ready",m.snapshot(ns).state);
        }
    }

    @Test public void movingOrUnknownVehicleCannotCalibrate() {
        LocationImuMath m = new LocationImuMath();
        for(long ns=1_000_000_000L;ns<8_000_000_000L;ns+=20_000_000L) {
            m.vehicle(ns/1_000_000L, 5); sample(m,ns,0.01,0,0);
        }
        assertNotEquals("ready",m.snapshot(8_000_000_000L).state);
    }

    @Test public void duplicatesDoNotIntegrateAndGapChangesEpoch() {
        LocationImuMath m = new LocationImuMath();
        long ns=calibrate(m,0); m.vehicle(ns/1_000_000L,10);
        sample(m,ns,0.01,0.2,0);
        LocationImuMath.Snapshot a=m.snapshot(ns+2_000_000L);
        sample(m,ns,0.01,0.2,0);
        assertEquals(a.angle,m.snapshot(ns+2_000_000L).angle,0);
        assertTrue(m.snapshot(ns+2_000_000L).info.contains("dup="));
        sample(m,ns+300_000_000L,0.01,0.2,0);
        assertNotEquals(a.epoch,m.snapshot(ns+302_000_000L).epoch);
        assertEquals(0,m.snapshot(ns+302_000_000L).angle,0);
    }

    @Test public void clockJumpAndExpiredSamplesAreNotReady() {
        LocationImuMath m=new LocationImuMath(); long ns=calibrate(m,0);
        assertEquals("stale",m.snapshot(ns+200_000_000L).state);
        m.gyro(ns,ns+2_000_000L,wall(ns+2_000_000L)+1000,2,0,0,0.01);
        assertNotEquals("ready",m.snapshot(ns+2_000_000L).state);
    }

    @Test public void oppositeTurnsRetainAbsoluteMotionAndTransientDelayKeepsBias() {
        LocationImuMath m=new LocationImuMath();long ns=calibrate(m,0);
        m.vehicle(ns/1_000_000L,10);
        for(int i=0;i<50;i++,ns+=20_000_000L)sample(m,ns,.01,.05,0);
        for(int i=0;i<50;i++,ns+=20_000_000L)sample(m,ns,.01,-.05,0);
        LocationImuMath.Snapshot s=m.snapshot(ns);
        assertEquals(0,s.angle,.003);
        assertTrue(s.turnTravel>.095);
        assertTrue(s.encode("12345-123456789").length()<=90);
        long epoch=s.epoch;
        m.gyro(ns-200_000_000L,ns,wall(ns),2,0,0,.01);
        assertNotEquals("ready",m.snapshot(ns).state);
        sample(m,ns+20_000_000L,.01,0,0);
        LocationImuMath.Snapshot recovered=m.snapshot(ns+22_000_000L);
        assertEquals("ready",recovered.state);
        assertNotEquals(epoch,recovered.epoch);
        assertEquals(0,recovered.turnTravel,0);
    }

    @Test public void timeDomainsAreExplicitAndOldSamplesRejected() {
        long ns=7_000_000_000L, now=ns+2_000_000L;
        assertEquals(ns,LocationImuMath.time(ns,now,wall(now)).nanos);
        assertEquals("boot_us",LocationImuMath.time(ns/1000,now,wall(now)).source);
        long unix=wall(ns)*1000;
        assertEquals("unix_us",LocationImuMath.time(unix,now,wall(now)).source);
        assertEquals(ns,LocationImuMath.time(unix,now,wall(now)).nanos);
        assertEquals(0,LocationImuMath.time(ns,now+300_000_000L,wall(now+300_000_000L)).nanos);
        assertEquals(0,LocationImuMath.time(0,now,wall(now)).nanos);
    }
}
