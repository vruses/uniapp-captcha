const captchaScriptUrl = "https://turing.captcha.qcloud.com/TJCaptcha.js";
const captchaAppId = "199999999";

// 加载腾讯验证码脚本
function loadCaptchaSDK() {
  return new Promise((resolve, reject) => {
    // 检查是否已经加载过
    if (window.TencentCaptcha) {
      resolve(true);
      return;
    }

    // 创建并加载脚本
    const script = document.createElement("script");
    script.src = captchaScriptUrl;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      reject("验证码加载失败");
    };
    document.head.appendChild(script);
  });
}

// 初始化验证码
function initCaptcha() {
  return new Promise<CaptchaCallbackParams>((resolve, reject) => {
    try {
      const captcha = new window.TencentCaptcha(captchaAppId, (res) => {
        if (res.ret === 0) {
          resolve(res);
        }
        // empty while ret===2
        // resolve 会跟随实例被一起清理
      });
      captcha.show();
    } catch (error) {
      reject("验证码初始化失败");
    }
  });
}

// captcha 生命周期可以由 sdk 自己控制，直接通过函数获取
export default function useCaptcha() {
  return loadCaptchaSDK().then(() => {
    return initCaptcha();
  });
}
