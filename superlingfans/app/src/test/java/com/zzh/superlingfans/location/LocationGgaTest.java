package com.zzh.superlingfans.location;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;

import org.junit.Test;

/** 停车静止状态的 NMEA GGA 解析测试样本。 */
public class LocationGgaTest {

    private static final String REAL = "$GNGGA,080000.00,3015.24681,N,11030.48123,E,1,29,0.72,100.0,M,,M,,*5A";

    @Test
    public void parsesRealSentence() {
        LocationGga.Fix fix = LocationGga.parse(REAL);
        assertNotNull(fix);
        assertEquals(30.2541135, fix.lat, 1e-7);
        assertEquals(110.5080205, fix.lon, 1e-7);
        assertEquals(29, fix.satellites);
    }

    @Test
    public void southWestAreNegative() {
        LocationGga.Fix fix = LocationGga.parse("$GPGGA,080000.00,3352.00000,S,15112.00000,W,1,08,0.9,1.0,M,0.0,M,,");
        assertNotNull(fix);
        assertEquals(-33.8666667, fix.lat, 1e-6);
        assertEquals(-151.2, fix.lon, 1e-6);
    }

    @Test
    public void rejectsNonNmeaAndEmpty() {
        assertNull(LocationGga.parse(null));
        assertNull(LocationGga.parse("$GNRMC,080000.00,A,3015.24681,N,11030.48123,E,0.0,,010126,,,A*63"));
        assertNull(LocationGga.parse("$GNGGA,080000.00,,,,,0,00,,,M,,M,,"));
    }
}
