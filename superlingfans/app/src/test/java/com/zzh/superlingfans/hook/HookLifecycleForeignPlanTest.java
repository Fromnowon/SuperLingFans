package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertSame;

import org.junit.Test;

import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

/** 关闭/重启只处理独立版自身计划，其他应用提供的同插件运行时不被触碰。 */
public class HookLifecycleForeignPlanTest {
    @Test
    public void foreignPrimaryIsRemovedAndRemainingPlansKeepOrder() {
        HookCatalog.Variant variant = floatingF510c();
        Set<HookCatalog.HookPlan> foreign = new HashSet<>();
        foreign.add(variant.primaryPlan);

        HookCatalog.Variant own = HookLifecycleActionCoordinator.withoutPlans(variant, foreign);

        assertNotNull(own);
        assertEquals(variant.allPlans().size() - 1, own.allPlans().size());
        assertSame(variant.allPlans().get(1), own.primaryPlan);
        assertEquals(variant.controlType, own.controlType);
    }

    @Test
    public void noForeignPlansKeepsVariantAndAllForeignYieldsNull() {
        HookCatalog.Variant variant = floatingF510c();
        assertSame(variant,
                HookLifecycleActionCoordinator.withoutPlans(variant, Collections.emptySet()));
        assertNull(HookLifecycleActionCoordinator.withoutPlans(variant,
                new HashSet<>(variant.allPlans())));
    }

    private static HookCatalog.Variant floatingF510c() {
        HookCatalog.Feature feature = HookCatalog.find("floating_activityview_hook");
        assertNotNull(feature);
        HookCatalog.Variant variant = feature.resolve(new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return "28";
            if ("settings get global tice_car_model".equals(command)) return "F510C";
            return "";
        }).resolve());
        assertNotNull(variant);
        assertEquals(3, variant.allPlans().size());
        return variant;
    }
}
