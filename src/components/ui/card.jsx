import { cn } from "../lib/utils";

export const Card = (props) => {
  const { class: className, ...rest } = props;
  return (
    <div
      ref={props.ref}
      class={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}
      {...rest}
    />
  );
};

export const CardHeader = (props) => {
  const { class: className, ...rest } = props;
  return (
    <div
      ref={props.ref}
      class={cn("flex flex-col space-y-1.5 p-6", className)}
      {...rest}
    />
  );
};

export const CardTitle = (props) => {
  const { class: className, ...rest } = props;
  return (
    <h3
      ref={props.ref}
      class={cn("text-2xl font-semibold leading-none tracking-tight", className)}
      {...rest}
    />
  );
};

export const CardDescription = (props) => {
  const { class: className, ...rest } = props;
  return (
    <p
      ref={props.ref}
      class={cn("text-sm text-muted-foreground", className)}
      {...rest}
    />
  );
};

export const CardContent = (props) => {
  const { class: className, ...rest } = props;
  return (
    <div
      ref={props.ref}
      class={cn("p-6 pt-0", className)}
      {...rest}
    />
  );
};

export const CardFooter = (props) => {
  const { class: className, ...rest } = props;
  return (
    <div
      ref={props.ref}
      class={cn("flex items-center p-6 pt-0", className)}
      {...rest}
    />
  );
};
