import { cn } from "@/lib/utils";
import { ElementType, HTMLProps, ReactNode } from "react";

const TYPOGRAPHY_VARIANT_CLASS: Record<string, string> = {
  "Regular/Reg12": "reg12",
  "Regular/Reg14": "reg14",
  "Medium/Med12": "med12",
  "Medium/Med14": "med14",
  "Medium/Med16": "med16",
};

export interface IUI_TypographyProps extends HTMLProps<HTMLElement> {
  component?: ElementType;
  className?: string;
  children?: ReactNode;
  color?: string;
  variant?: keyof typeof TYPOGRAPHY_VARIANT_CLASS | string;
}

const UI_Typography = (props: IUI_TypographyProps) => {
  const {
    component: Component = "span",
    className,
    children,
    color,
    variant,
    ...otherProps
  } = props;

  const variantClass =
    (variant && TYPOGRAPHY_VARIANT_CLASS[variant]) || "reg12";

  return (
    <Component {...otherProps} className={cn("base", variantClass, className)}>
      {children}
    </Component>
  );
};

export default UI_Typography;
