# 本地安装与维护

## 安装

当前提供本地插件包，下面以 DSH Desktop 的 desktop profile 为例。安装前先启动过一次 DSH Desktop，让它建立 profile。当前实现基于 DSH **0.2.2-rc.5** 的插件接口，其他版本需自行确认兼容性。

### 1. 准备插件目录

将本项目保存到固定位置，例如 `D:/Plugins/dsh-omni-model`。目录需要包含 [package.json](../package.json)、[cordis.patch.yml](../cordis.patch.yml) 和 [lib](../lib/)；客户端文件已经构建好，无需另行编译。

### 2. 安装到 profile

在能够运行 dsh 命令的终端中执行，把路径换成你的实际项目位置：

```powershell
dsh plugin --profile desktop add "D:/Plugins/dsh-omni-model"
```

这是本地包安装形式，本项目尚未提供已发布的 npm 版本。若你的 DSH 版本不支持通过此命令加载本地目录，可使用下面的手动方式。

### 手动安装

默认 profile 位于：

```text
Windows: %USERPROFILE%\.dsh\profiles\desktop\
macOS/Linux: ~/.dsh/profiles/desktop/
```

如果设置了 DSH_HOME，以该目录下的 profiles/desktop 为准。

1. 退出 DSH Desktop，并备份 profile 的 package.json 与 cordis.patch.yml。
2. 把插件目录复制到 profile 的 node_modules/dsh-omni-model 下，至少保留包清单、bundle 声明和 lib 目录。
3. 在 profile 的 package.json 中，将 dsh-omni-model 追加到 dsh.profile.bundles 数组。保留原有内容，不要覆盖整个清单：

```json
{
  "dsh": {
    "profile": {
      "bundles": ["其他原有插件", "dsh-omni-model"]
    }
  }
}
```

4. 插件包自带 `omni-model` 注册项。若此前在 profile 的 `cordis.patch.yml` 中手动添加过同名 `insert` 条目，启用 bundle 后移除该旧条目，避免重复注册。
5. 重新打开 DSH Desktop，点击会话输入框旁的模型按钮，再点「模型」查看聚合列表。

手动复制的包可能被后续包管理操作清理，执行 profile 依赖更新后应检查它是否仍在。

## 更新与卸载

**更新插件：**重新安装本地包；手动安装时，用新版插件文件覆盖已安装目录。刷新 DSH 页面检查效果，仍未加载时退出并重新打开 DSH Desktop。OpenRouter 目录更新与插件代码更新是两回事，目录会自动刷新，插件代码需要自行更新。

**卸载手动安装：**退出 DSH，移除 profile 中对应的 bundle 名称和 insert 条目，再删除 node_modules/dsh-omni-model。若另行添加过 dependencies 项，也一并移除，然后重新启动。
