<template>
  <view>
    <view @click="openCaptcha">
      <slot></slot>
    </view>
  </view>
</template>

<script lang="ts" setup>
import useCaptcha from "./composables/useCaptcha";

const emit = defineEmits(["submit"]);

// h5 可直接通过函数调用唤起验证码，兼容 app-plus 的组件用法
function openCaptcha() {
  useCaptcha().then((res) => {
    if (res.ret === 0) {
      emit("submit", res);
    }
  });
}
</script>
