import { createEffect, createSignal } from "solid-js";
import { cn } from "../lib/utils";

export const Progress = (props) => {
  const { value = 0, class: className, ...rest } = props;
  const [progress, setProgress] = createSignal(value);

  // Update progress setiap kali props.value berubah
  createEffect(() => {
    setProgress(value);
  });

  return (
    <div
      class={cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className)}
      {...rest}
    >
      <div
        class="h-full bg-primary transition-all duration-300"
        style={{
          transform: `translateX(-${100 - progress()}%)`,
        }}
      />
    </div>
  );
};
