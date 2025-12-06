<template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ ticket }}</text>
    </view>
    <!-- #ifdef H5 -->
    <CaptchaH5 @submit="submitSMSCode">
      <button class="title">发送验证码</button>
    </CaptchaH5>
    <!-- #endif -->
    <!-- #ifdef APP-PLUS -->
    <CaptchaApp @submit="submitSMSCode">
      <button class="title">发送验证码</button>
    </CaptchaApp>
    <!-- #endif -->
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { CaptchaApp, CaptchaH5 } from "@/components/captcha";

const ticket = ref("captcha ticket");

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
