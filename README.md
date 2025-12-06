# uniapp-captcha

基于 vue3，ts，uniApp 接入 T-Sec 天御 验证码（腾讯云 jsSDK）示例，兼容 H5 与 App 平台，不支持小程序。

**提供两种使用方法**

- `src/components/captcha/`：H5 和 APP 组件实现。
- `src/components/captcha_uni/`：H5 和 APP 通用组件。

## 快速开始

安装依赖：

```bash
pnpm install
# 或者使用 npm / yarn
# npm install
# yarn install
```

开发/运行（示例为 H5）：

```bash
pnpm dev:h5
```

## 使用示例

1. h5 和 app 分开使用

```vue
<template>
  <!-- 在 app-plus 场景下使用 CaptchaApp -->
  <!-- #ifdef APP-PLUS -->
  <CaptchaApp @submit="submitSMSCode"
    ><button>点击触发验证码（App）</button>
  </CaptchaApp>
  <!-- #endif -->

  <!-- 在 H5 场景下使用 CaptchaH5 -->
  <!-- #ifdef H5 -->
  <CaptchaH5 @submit="submitSMSCode"
    ><button>点击触发验证码（H5）</button>
  </CaptchaH5>
  <!-- #endif -->
</template>

<script setup lang="ts">
import { CaptchaApp, CaptchaH5 } from "@/components/captcha";

const ticket = ref("captcha ticket");

/** 验证成功后发送相关信息 */
function submitSMSCode(result: CaptchaCallbackParams) {
  ticket.value = result.ticket;
  console.log("sms message has been sent");
}
</script>
```

1. h5 和 app 组件共用

```vue
<template>
  <button @click="captchaVisible = true">h5 & app-plus</button>
  <CaptchaUni
    v-if="captchaVisible"
    @submit="submitSMSCode"
    @close="captchaVisible = false"
  ></CaptchaUni>
</template>

<script setup lang="ts">
import CaptchaUni from "@/components/captcha_uni/index.vue";

const ticket = ref("captcha ticket");
// 控制组件卸载或挂载触发验证码
const captchaVisible = ref(false);

/** 验证成功后发送相关信息 */
function submitSMSCode(result: CaptchaCallbackParams) {
  ticket.value = result.ticket;
  console.log("sms message has been sent");
}
</script>
```

## 代码说明

- `src/components/captcha/`：

  - `composables/useCaptcha.ts`：
    - 验证码懒加载函数, 验证成功时返回包裹值对象的 promise
  - `/App.vue`：
    - 渲染层与逻辑层通信，成功时将值从渲染层传到逻辑层，再 emit 给父组件
  - `/H5.vue`：
    - 兼容 app 的用法，但是可以直接在逻辑层操作 window 和 dom，将值 emit 给父组件

- `src/components/captcha-uni/`：

  - `/useCaptcha.ts`：
    - 验证码懒加载函数, 验证成功和主动关闭都返回 promise
  - `/index.vue`：

    - 通过 v-if 与 mounted ，反复挂载和卸载实现验证码的开关，通信逻辑全部在 renderjs 里完成，不需要在 template 里写兼容代码，所以能同时兼容 h5 和 app

- 第一种需要封装和使用两套组件，但用法简单。第二种能统一使用一套组件，但用法比较复杂。看自己取舍。

## 相关文档

- 腾讯云验证码：
  - https://cloud.tencent.com/document/product/1110/36841
- uniapp renderjs 的使用：
  - https://uniapp.dcloud.net.cn/tutorial/renderjs.html#renderjs

## 注意事项

- 将 `captchaAppId` 替换为自己的 AppID（`useCaptcha.ts` ）。
