import { useState, useCallback, type ReactNode } from "react";
import {
  LoadingContext,
  type LoadingContextType,
  type LoadingOptions,
} from "./types";
import { LoadingSpinner } from "./LoadingSpinner";

interface LoadingProviderProps {
  children: ReactNode;
}

export const LoadingProvider = ({ children }: LoadingProviderProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<LoadingOptions>({});

  const startLoading = useCallback((newOptions: LoadingOptions = {}) => {
    setOptions(newOptions);
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
    setOptions({});
  }, []);

  const value: LoadingContextType = {
    isLoading,
    startLoading,
    stopLoading,
    options,
  };

  // グローバルローディングはfullScreenまたはoverlay指定時のみ表示
  const showGlobalLoading =
    isLoading && (options.fullScreen || options.overlay);

  return (
    <LoadingContext.Provider value={value}>
      {children}
      {showGlobalLoading && (
        <LoadingSpinner
          loading={isLoading}
          fullScreen={options.fullScreen}
          overlay={options.overlay}
          {...options}
        />
      )}
    </LoadingContext.Provider>
  );
};
