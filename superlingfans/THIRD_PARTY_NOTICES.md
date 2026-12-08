# 第三方组件声明

超级菱粉独立版以 GPL-3.0 发布（见 [LICENSE](LICENSE)）。APK 与构建过程中使用的第三方组件如下，各组件按其自身许可证授权。

| 组件 | 用途 | 许可证 |
|---|---|---|
| [Frida](https://github.com/frida/frida)（`app/src/main/assets/frida-inject-*.gz`） | 本地注入器 | wxWindows Library Licence 3.1 |
| [frida-java-bridge](https://github.com/frida/frida-java-bridge)（打包进 `app/src/main/assets/frida/*.js`） | 插件脚本 Java 运行时 | LGPL-2.0 WITH WxWindows-exception-3.1 |
| [frida-compile](https://github.com/frida/frida-compile) | 构建期编译插件脚本 | wxWindows Library Licence 3.1 |
| [TypeScript](https://github.com/microsoft/TypeScript) | 构建期编译插件脚本 | Apache-2.0 |
| [libadb-android](https://github.com/MuntashirAkon/libadb-android) | 本机回环 ADB 连接 | GPL-3.0-or-later OR Apache-2.0 |
| [sun-security-android](https://github.com/MuntashirAkon/sun-security-android) | ADB 身份证书 | GPL-2.0 WITH Classpath-exception-2.0 |
| AndroidX Annotation / Core | Android 基础库 | Apache-2.0 |
| Gradle Wrapper | 构建 | Apache-2.0 |
| JUnit 4、org.json（仅测试） | 单元测试 | EPL-1.0、Public Domain |

## 可选网络服务

底栏三方音乐的封面与歌词展示会按需调用酷狗公开搜索接口（`mobilecdn.kugou.com`）、网易云音乐公开歌词接口（`music.163.com`）并使用阿里公共 HTTP DNS（`223.5.5.5`）。上述接口均属第三方公开服务，不参与插件下载、注入或运行控制，断网不影响核心功能。

## 商标

“五菱”“宝骏”“小菱”等名称及原车系统属于其各自权利人。本项目与上述厂商无官方授权或合作关系。
