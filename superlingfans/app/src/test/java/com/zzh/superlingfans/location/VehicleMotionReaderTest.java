package com.zzh.superlingfans.location;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public class VehicleMotionReaderTest {
    @Test public void snapshotConvertsVendorKmhToMpsAndPreservesSteering() {
        VehicleMotionReader.Sample sample = new VehicleMotionReader.Sample(10000,
                new VehicleMotionReader.Reading(36, 0, ""),
                new VehicleMotionReader.Reading(6.625, 2066812084, ""));
        assertEquals("10000,10.0,6.625", sample.encode());
        assertEquals("", sample.error());
    }

    @Test public void missingValuesStayUnknownInsteadOfZero() {
        VehicleMotionReader.Sample sample = new VehicleMotionReader.Sample(10000,
                VehicleMotionReader.Reading.failed("no_value"),
                VehicleMotionReader.Reading.failed("status_2"));
        assertEquals("10000,na,na", sample.encode());
        assertEquals("speed=no_value,steer=status_2", sample.error());
    }
}
