import { Loader2 } from "../icons";

export const LoadingState = ({ label = "Loading" }: { label?: string }) => (
  <div className="text-muted-foreground flex items-center gap-2 text-sm">
    <Loader2 className="h-4 w-4 animate-spin" />
    <span>{label}</span>
  </div>
);

export const ErrorState = ({
  title = "Something went wrong",
  message,
}: {
  title?: string;
  message?: string;
}) => (
  <div className="border-destructive/30 bg-destructive/10 rounded-md border p-4 text-sm">
    <p className="text-destructive font-medium">{title}</p>
    {message ? <p className="text-muted-foreground mt-1">{message}</p> : null}
  </div>
);
