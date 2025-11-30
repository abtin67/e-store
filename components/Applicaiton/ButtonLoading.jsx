import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";

export default function ButtonLoading({ type,className, text, loading, onClick , ...props }) {
  return (
    <Button type={type} disabled={loading} onClick={onClick} {...props} className={className}>
      {loading && <Loader2 className="animate-spin" />}
      {text}
    </Button>
  );
}
