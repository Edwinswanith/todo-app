import { Pressable } from "react-native";
import React from "react";
import { cn } from "@/lib/utils";
import { MaterialIcons } from "@expo/vector-icons";

const Checkbox = React.forwardRef<
  React.ElementRef<typeof Pressable>,
  React.ComponentPropsWithoutRef<typeof Pressable> & { checked?: boolean }
>(({ className, checked, ...props }, ref) => {
  return (
    <Pressable
      className={cn(
        "h-6 w-6 items-center justify-center rounded-sm border border-primary",
        className,
        checked && "bg-primary"
      )}
      ref={ref}
      {...props}
    >
      {checked && <MaterialIcons name="check" size={20} color="white" />}
    </Pressable>
  );
});

Checkbox.displayName = "Checkbox";

export { Checkbox };