<template>
  <view>
    <!-- 调用渲染层的函数 -->
    <view @click="render.openCaptcha">
      <slot></slot>
    </view>
  </view>
</template>

<script lang="ts">
// 选项式写法，函数才能被渲染层调用
export default {
  emit: ["submit"],
  methods: {
    notifyTicket(result: CaptchaCallbackParams) {
      this.$emit("submit", result);
    },
  },
};
</script>

<script module="render" lang="renderjs">
import useCaptcha from "./composables/useCaptcha";

export default {
  methods: {
    openCaptcha() {
      useCaptcha()
        .then((res) => {
          if (res.ret === 0) {
            // 调用逻辑层的函数
            this.$ownerInstance.callMethod("notifyTicket", res);
          }
        })
        .catch(() => {});
    },
  },
};
</script>
