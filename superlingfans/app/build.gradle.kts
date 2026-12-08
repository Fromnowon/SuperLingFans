import java.util.Properties
import java.io.File

plugins {
    id("com.android.application")
}

val versionProperties = Properties()
val versionPropertiesFile = rootProject.file("version.properties")
if (!versionPropertiesFile.isFile) {
    throw GradleException("SuperLingFans version registry is missing")
}
versionPropertiesFile.inputStream().use(versionProperties::load)
val superLingFansVersionName = versionProperties.getProperty("versionName", "").trim()
val superLingFansVersionCode = versionProperties.getProperty("versionCode", "")
    .trim().toIntOrNull()
if (!superLingFansVersionName.matches(Regex("^[0-9]+\\.[0-9]+\\.[0-9]+$"))
    || superLingFansVersionCode == null || superLingFansVersionCode <= 0) {
    throw GradleException("SuperLingFans version registry is invalid")
}

val signingProperties = Properties()
val signingPropertiesFile = rootProject.file("signing.properties")
if (signingPropertiesFile.isFile) {
    signingPropertiesFile.inputStream().use(signingProperties::load)
}
fun signingProperty(name: String): String? =
    providers.environmentVariable(name).orNull ?: signingProperties.getProperty(name)
val releaseStoreFile = signingProperty("SUPERLINGFANS_KEYSTORE")
val releaseStorePassword = signingProperty("SUPERLINGFANS_KEYSTORE_PASSWORD")
val releaseKeyAlias = signingProperty("SUPERLINGFANS_KEY_ALIAS")
val releaseKeyPassword = signingProperty("SUPERLINGFANS_KEY_PASSWORD")
val releaseSigningAvailable = listOf(releaseStoreFile, releaseStorePassword,
    releaseKeyAlias, releaseKeyPassword).all { !it.isNullOrBlank() }

android {
    namespace = "com.zzh.superlingfans"
    compileSdk = 37
    testBuildType = providers.gradleProperty("superLingFansTestBuildType")
        .orElse("debug").get()

    signingConfigs {
        if (releaseSigningAvailable) {
            create("releaseSigning") {
                storeFile = file(releaseStoreFile!!)
                storePassword = releaseStorePassword
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
            }
        }
    }

    defaultConfig {
        applicationId = "com.zzh.superlingfans"
        minSdk = 28
        targetSdk = 35
        versionCode = superLingFansVersionCode
        versionName = superLingFansVersionName

        ndk {
            abiFilters += listOf("arm64-v8a")
        }
        resConfigs("zh-rCN", "en")
    }

    buildTypes {
        debug {
            if (releaseSigningAvailable) signingConfig = signingConfigs.getByName("releaseSigning")
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            if (releaseSigningAvailable) signingConfig = signingConfigs.getByName("releaseSigning")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        create("public") {
            initWith(getByName("release"))
            matchingFallbacks += listOf("release")
        }
        create("internal") {
            initWith(getByName("release"))
            matchingFallbacks += listOf("release")
        }
    }

    buildFeatures {
        buildConfig = true
    }

    testOptions {
        unitTests.isReturnDefaultValues = true
    }

    packaging {
        jniLibs {
            useLegacyPackaging = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }

}

dependencies {
    implementation("androidx.annotation:annotation:1.9.1")
    implementation("androidx.core:core:1.13.1")
    implementation("com.github.MuntashirAkon:libadb-android:3.0.0")
    implementation("com.github.MuntashirAkon:sun-security-android:1.1")
    testImplementation("junit:junit:4.13.2")
    // Android's local-test org.json stubs throw on every method; use the JVM implementation in tests.
    testImplementation("org.json:json:20240303")
}

val verifyLocalHookAssets by tasks.registering {
    val manifestFile = layout.projectDirectory.file("src/main/assets/frida/local_hooks.json")
    val scripts = fileTree("src/main/assets/frida") { include("*.js") }
    inputs.files(manifestFile, scripts)
    doLast {
        val forbidden = fileTree("src/main/assets") {
            include("**/*.sl")
        }.files
        if (forbidden.isNotEmpty()) {
            throw GradleException("开源版禁止打包 SL1 密文: ${forbidden.joinToString { it.name }}")
        }
        if (!manifestFile.asFile.isFile) {
            throw GradleException("缺少本地插件索引；运行 node tools/frida-agent/scripts/build-hooks.mjs bundle")
        }
    }
}

tasks.matching { it.name == "preBuild" }.configureEach {
    dependsOn(verifyLocalHookAssets)
}
