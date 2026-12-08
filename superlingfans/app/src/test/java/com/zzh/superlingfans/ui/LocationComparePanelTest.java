package com.zzh.superlingfans.ui;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.io.File;
import java.io.FileInputStream;

/** 内置示例必须是真实统计：10 段停车、每 8 秒一个点、最远 12.88 米。 */
public class LocationComparePanelTest {

    @Test
    public void exampleMatchesMeasuredStatistics() throws Exception {
        File asset = new File("src/main/assets/location_example.json");
        assertTrue("缺少内置示例资产: " + asset.getAbsolutePath(), asset.isFile());
        LocationComparePanel.Data data;
        try (FileInputStream input = new FileInputStream(asset)) {
            data = LocationComparePanel.parseExample(input);
        }
        assertNotNull(data);
        assertTrue(data.example);
        assertEquals(10, data.stops);
        assertEquals(739_000, data.durationMs);
        assertEquals(12.88, data.maxMeters, 0.001);
        assertEquals(97, data.points.size());
        double far = data.points.stream().mapToDouble(p -> Math.hypot(p[0], p[1])).max().orElse(0);
        assertTrue("点里必须有一个接近最远的: " + far, far > 12.0);
        assertTrue("点不能都堆在圆心: " + far, far < 12.88);
    }
}
