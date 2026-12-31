/**
 * Public Settings App (`setting/index.js`) runtime APIs and UI components aligned with
 * docs.zepp.com/docs/reference/app-settings-api/.
 *
 * Runtime rules:
 * - `AppSettingsPage` and all 13 UI components are runtime-injected globals (do NOT `import` them; do NOT use JSX).
 * - Only `build(props)` runs (no `onInit` / `onReady` / `onShow` / `onHide` / `onDestroy` lifecycles).
 * - Access storage ONLY via `props.settingsStorage` (no global `settingsStorage` variable).
 */
declare namespace ZeppSettingsApi {
  /**
   * UI node returned directly by built-in component functions (Hyperscript style).
   * Return component calls directly from `build(props)` (for example, `return View(...)`),
   * NOT a wrapper callback (`() => View(...)`).
   */
  type RenderNode = any
  type RenderFunc = RenderNode
  type RenderChild = RenderNode | string | number | boolean | null | undefined
  type RenderChildren = RenderChild | Array<RenderChild>

  interface SettingsStorage {
    readonly length: number
    setItem(key: string, value: string): void
    getItem(key: string): string | null
    removeItem(key: string): void
    clear(): void
    toObject(): Record<string, string>
  }

  interface BuildProps {
    settingsStorage: SettingsStorage
  }

  type AppSettingsPageOptions<
    TData extends Record<string, any> = Record<string, any>,
    TCustom extends Record<string, any> = Record<string, any>,
  > = {
    state?: TData
    build(props: BuildProps): RenderNode
  } & TCustom &
    ThisType<{ state: TData } & TCustom>

  interface AuthProps {
    title?: string
    label?: string
    description?: string
    status?: string
    state?: string
    settingsKey?: string
    authorizeUrl?: string
    requestTokenUrl?: string
    requestTokenHeader?: 'basic'
    clientId?: string
    clientSecret?: string
    scope?: string
    pkce?: boolean
    oAuthParams?: Record<string, any>
    onAccessToken?: (...args: any[]) => void
    onReturn?: (oauthParams: Record<string, string> | string) => void
  }

  interface ButtonProps {
    color?: 'default' | 'primary' | 'secondary' | string
    style?: Record<string, any>
    label?: string
    onClick?: () => void
  }

  interface ImageProps {
    style?: Record<string, any>
    src: string
    alt?: string
    width?: string | number
    height?: string | number
  }

  interface LinkProps {
    source?: string
  }

  interface SectionProps {
    style?: Record<string, any>
    title?: string
    description?: string
  }

  interface SelectOption {
    name?: string
    value?: string
  }

  interface SelectStyleProps {
    title?: Record<string, any>
    label?: Record<string, any>
    select?: Record<string, any>
    option?: Record<string, any>
    [key: string]: any
  }

  interface SelectProps {
    label?: string
    options?: Array<SelectOption>
    multiple?: boolean
    value?: string | Array<string>
    onChange?: (value: string | Array<string>) => void
    title?: string
    settingsKey?: string
    style?: SelectStyleProps
  }

  interface SliderProps {
    label?: string
    max?: number
    min?: number
    step?: number
    value?: number
    onChange?: (value: number) => void
    settingsKey?: string
  }

  interface TextProps {
    style?: Record<string, any>
    align?: 'left' | 'center' | 'right' | string
    bold?: boolean
    italic?: boolean
    paragraph?: boolean
  }

  interface TextImageRowProps {
    label?: string
    sublabel?: string
    icon?: string
    iconColor?: string
    rounded?: boolean
    iconRight?: boolean
  }

  interface TextInputProps {
    label?: string
    disabled?: boolean
    multiline?: boolean
    placeholder?: string
    rows?: number | string
    type?: string
    bold?: boolean
    value?: string
    onChange?: (value: string) => void
    settingsKey?: string
    labelStyle?: Record<string, any>
    subStyle?: Record<string, any>
  }

  interface ToastProps {
    duration?: number
    horizontal?: string
    message?: string
    vertical?: string
    visible?: boolean
    onClose?: () => void
  }

  interface ToggleProps {
    label?: string
    settingsKey?: string
    value?: boolean
    onChange?: (value: boolean) => void
  }

  interface ViewProps {
    style?: Record<string, any>
    onClick?: () => void
  }
}

declare function AppSettingsPage<
  TData extends Record<string, any> = Record<string, any>,
  TCustom extends Record<string, any> = Record<string, any>,
>(options: ZeppSettingsApi.AppSettingsPageOptions<TData, TCustom>): void
declare function Auth(props: ZeppSettingsApi.AuthProps): ZeppSettingsApi.RenderFunc
declare function Button(props: ZeppSettingsApi.ButtonProps): ZeppSettingsApi.RenderFunc
declare function Image(props: ZeppSettingsApi.ImageProps): ZeppSettingsApi.RenderFunc
declare function Link(props: ZeppSettingsApi.LinkProps, renderFuncArr?: ZeppSettingsApi.RenderChildren): ZeppSettingsApi.RenderFunc
declare function Section(props: ZeppSettingsApi.SectionProps, renderFuncArr?: ZeppSettingsApi.RenderChildren): ZeppSettingsApi.RenderFunc
declare function Select(props: ZeppSettingsApi.SelectProps): ZeppSettingsApi.RenderFunc
declare function Slider(props: ZeppSettingsApi.SliderProps): ZeppSettingsApi.RenderFunc
declare function Text(props: ZeppSettingsApi.TextProps, renderFuncArr?: ZeppSettingsApi.RenderChildren): ZeppSettingsApi.RenderFunc
declare function TextImageRow(props: ZeppSettingsApi.TextImageRowProps): ZeppSettingsApi.RenderFunc
declare function TextInput(props: ZeppSettingsApi.TextInputProps): ZeppSettingsApi.RenderFunc
declare function Toast(props: ZeppSettingsApi.ToastProps): ZeppSettingsApi.RenderFunc
declare function Toggle(props: ZeppSettingsApi.ToggleProps): ZeppSettingsApi.RenderFunc
declare function View(props: ZeppSettingsApi.ViewProps, renderFuncArr?: ZeppSettingsApi.RenderChildren): ZeppSettingsApi.RenderFunc

