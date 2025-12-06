<template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ ticket }}</text>
    </view>
    <!-- #ifdef H5 -->
    <CaptchaH5 @submit="submitSMSCode">
      <button class="title">h5</button>
    </CaptchaH5>
    <!-- #endif -->
    <!-- #ifdef APP-PLUS -->
    <CaptchaApp @submit="submitSMSCode">
      <button class="title">app-plus</button>
    </CaptchaApp>
    <!-- #endif -->
    <button class="title" @click="captchaVisible = true">h5 & app-plus</button>
    <CaptchaUni
      v-if="captchaVisible"
      @submit="submitSMSCode"
      @close="captchaVisible = false"
    ></CaptchaUni>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { CaptchaApp, CaptchaH5 } from "@/components/captcha";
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

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
