export type TailwindColor =
  | "emphasis-low"
  | "emphasis-medium"
  | "emphasis-high"
  | "surface-stroke"
  | "surface-stroke-icon"
  | "surface-second-c"
  | "surface-bg"

  // success
  | "semantic-success-10"
  | "semantic-success-default"
  | "semantic-success-100"

  // error
  | "semantic-error-10"
  | "semantic-error-default"
  | "semantic-error-100"

  // secondary
  | "secondary-default"
  | "secondary-10"
  | "secondary-25"
  | "secondary-75"
  | "secondary-100"

  // primary
  | "semantic-info-default"
  | "secondary-default"
  | "primary-default"
  | "primary-10"
  | "primary-25"
  | "primary-75"
  | "basic";

type WithImportant<T extends string> = `!${T}` | T;

export type BgColor = WithImportant<`bg-${TailwindColor}`>;
export type TextColor = WithImportant<`text-${TailwindColor}`> | "text-current";
export type StrokeColor =
  | WithImportant<`stroke-${TailwindColor}`>
  | "stroke-current";
export type BorderColor = WithImportant<`border-${TailwindColor}`>;
