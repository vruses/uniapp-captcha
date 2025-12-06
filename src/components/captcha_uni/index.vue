<template>
  <view></view>
</template>

<script lang="ts">
export default {
  emit: ["submit", "close"],
  methods: {
    notifyTicket(result: CaptchaCallbackParams) {
      this.$emit("submit", result);
    },
    notifyClose() {
      this.$emit("close");
    },
  },
};
</script>

<script module="render" lang="renderjs">
import useCaptcha from "./useCaptcha";

export default {
  mounted() {
    useCaptcha().then((res) => {
      if (res.ret === 0) {
        this.$ownerInstance.callMethod("notifyTicket", res);
      }
      this.$ownerInstance.callMethod("notifyClose");
    });
  },
};
</script>
