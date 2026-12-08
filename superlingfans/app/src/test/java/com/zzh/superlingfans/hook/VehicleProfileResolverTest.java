package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public final class VehicleProfileResolverTest {
    @Test
    public void android13OverridesConflictingModelFieldsAsHuaqinVehicle() {
        Map<String, String> responses = new HashMap<>();
        responses.put("getprop ro.build.version.sdk", "33");
        responses.put("settings get global tice_car_model", "F510S");
        responses.put("getprop ro.boot.serialno", "");
        responses.put("getprop ro.serialno", "");
        responses.put("getprop ro.build.display.id", "V4.02.63");
        List<String> commands = new ArrayList<>();
        VehicleProfileResolver resolver = new VehicleProfileResolver(command -> {
            commands.add(command);
            return responses.containsKey(command) ? responses.get(command) : "";
        });
        resolver.setManualModel("F510C");

        VehicleProfileResolver.Profile profile = resolver.resolve();

        assertEquals("HUAQIN", profile.model);
        assertEquals("华勤车机", profile.modelLabel);
        assertEquals("sdk:android13_huaqin", profile.source);
        assertTrue(profile.known);
        assertFalse(commands.contains("settings get global tice_car_model"));
    }

    @Test
    public void android13HuaqinReadsF520M0ModelCodeForVariantSplit() {
        Map<String, String> responses = new HashMap<>();
        responses.put("getprop ro.build.version.sdk", "33");
        responses.put("getprop ro.build.display.id", "TQ3A.230805.001.S1");
        responses.put("getprop persist.vendor.sgmw.vehicle.model", "F520M0");
        VehicleProfileResolver resolver = new VehicleProfileResolver(
                command -> responses.containsKey(command) ? responses.get(command) : "");

        VehicleProfileResolver.Profile profile = resolver.resolve();

        assertEquals("HUAQIN", profile.model);
        assertEquals("F520M0", profile.modelCode);
        assertEquals("TQ3A.230805.001.S1", profile.display);
        assertEquals("230805001", profile.systemVersionCode);
        assertEquals("huaqin_f520m0", HookCatalog.variantId(profile));
        assertTrue(profile.toJson().contains("\"modelCode\":\"F520M0\""));
    }

    @Test
    public void android9KeepsExplicitModelResolution() {
        Map<String, String> responses = new HashMap<>();
        responses.put("getprop ro.build.version.sdk", "28");
        responses.put("settings get global tice_car_model", "F510S");
        responses.put("getprop ro.boot.serialno", "");
        responses.put("getprop ro.serialno", "");
        responses.put("getprop ro.build.display.id", "V4.02.63");
        VehicleProfileResolver resolver = new VehicleProfileResolver(
                command -> responses.containsKey(command) ? responses.get(command) : "");

        VehicleProfileResolver.Profile profile = resolver.resolve();

        assertEquals("F510S", profile.model);
        assertEquals("settings:tice_car_model", profile.source);
    }

    @Test
    public void historicalF511sCodeIsNormalizedAsHuaqinHeadUnit() {
        Map<String, String> responses = new HashMap<>();
        responses.put("getprop ro.build.version.sdk", "28");
        responses.put("settings get global tice_car_model", "F511S");
        responses.put("getprop ro.boot.serialno", "");
        responses.put("getprop ro.serialno", "");
        responses.put("getprop ro.build.display.id", "V4.02.63");
        VehicleProfileResolver resolver = new VehicleProfileResolver(
                command -> responses.containsKey(command) ? responses.get(command) : "");

        VehicleProfileResolver.Profile profile = resolver.resolve();

        assertEquals("HUAQIN", profile.model);
        assertEquals("华勤车机", profile.modelLabel);
        assertEquals("settings:tice_car_model", profile.source);
        assertTrue(profile.known);
    }

    @Test
    public void manualModelOverrideWinsOverAutoResolutionAndCanBeCleared() {
        Map<String, String> responses = new HashMap<>();
        responses.put("getprop ro.build.version.sdk", "28");
        responses.put("settings get global tice_car_model", "");
        responses.put("getprop ro.boot.serialno", "");
        responses.put("getprop ro.serialno", "");
        responses.put("getprop ro.build.display.id", "");
        VehicleProfileResolver resolver = new VehicleProfileResolver(
                command -> responses.containsKey(command) ? responses.get(command) : "");

        resolver.setManualModel("f510c");
        VehicleProfileResolver.Profile overridden = resolver.resolve();

        assertEquals("F510C", overridden.model);
        assertEquals("星光系列", overridden.modelLabel);
        assertEquals("manual", overridden.source);
        assertTrue(overridden.known);

        resolver.setManualModel("");
        VehicleProfileResolver.Profile auto = resolver.resolve();
        assertEquals("UNKNOWN", auto.model);
        assertFalse(auto.known);
    }

    @Test
    public void unknownManualModelFallsBackToAutomaticResolution() {
        VehicleProfileResolver resolver = new VehicleProfileResolver(command -> "");
        resolver.setManualModel("NOT_A_MODEL");
        VehicleProfileResolver.Profile profile = resolver.resolve();
        assertEquals("UNKNOWN", profile.model);
        assertFalse(profile.known);
    }
}
