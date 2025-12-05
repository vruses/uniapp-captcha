/** captcha 回调结果参数 */
interface CaptchaCallbackParams {
  /** 验证结果，0：验证成功。2：用户主动关闭验证码 */
  ret: number;
  /** 验证成功的票据，当且仅当 ret = 0 时 ticket 有值 */
  ticket: string;
  /** 验证码应用ID */
  CaptchaAppId: String;
  /** 自定义透传参数 */
  bizState: any;
  /** 本次验证的随机串，后续票据校验时需传递该参数 */
  randstr: string;
  /** 验证码校验接口耗时（ms） */
  verifyDuration: number;
  /** 操作校验成功耗时（用户动作+校验完成）(ms) */
  actionDuration: number;
  /** 链路sid */
  sid: string;
}

interface CaptchaInstance {
  show(): void;
  destroy(): void;
  getTicket(): { CaptchaAppId: string; ticket: string };
}

interface Window {
  TencentCaptcha: new (
    captchaAppId: string,
    callback: (res: CaptchaCallbackParams) => void,
    options?: any
  ) => CaptchaInstance;
}
