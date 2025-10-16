import { Text, Pressable } from "react-native";
import React from "react";
import { cn } from "@/lib/utils";

const Button = React.forwardRef<
  React.ElementRef<typeof Pressable>,
  React.ComponentPropsWithoutRef<typeof Pressable> & {_textClassName?:string}
>(({ className, _textClassName, ...props }, ref) => {
  return (
    <Pressable
      className={cn(
        "flex-row items-center justify-center rounded-md bg-primary p-2",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

const ButtonText = React.forwardRef<
  React.ElementRef<typeof Text>,
  React.ComponentPropsWithoutRef<typeof Text>
>(({ className, ...props }, ref) => {
  return (
    <Text
      className={cn(
        "text-center text-sm font-medium text-primary-foreground",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
ButtonText.displayName = "ButtonText";

export { Button, ButtonText };