import React, { ButtonHTMLAttributes, ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface ButtonLoadingProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  loadingLabel?: string;
  children?: ReactNode;
}

export default function ButtonLoading({
  label = "Submit",
  loadingLabel = "Loading...",
  disabled,
  onClick,
  ...props
}: ButtonLoadingProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      setIsLoading(true);
      try {
        onClick(e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Button
      disabled={disabled || isLoading}
      onClick={handleClick}
      className="flex items-center gap-2"
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {isLoading ? loadingLabel : label}
    </Button>
  );
}
