import { useSearchParams } from 'next/navigation';
import type {
  AppRouterInstance,
  NavigateOptions,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useRouter } from '@/i18n/routing';

type Params = Record<string, string | null | undefined>;

interface SmartRouterOptions {
  extraParams?: Params;
  options?: NavigateOptions;
  preserveParams?: boolean;
}

export function useSmartRouter(): AppRouterInstance &
{ push: (url: string, config?: SmartRouterOptions) => void; replace: (url: string, config?: SmartRouterOptions) => void; } {
  const router = useRouter();
  const searchParams = useSearchParams();

  const buildUrl = (
    url: string,
    extraParams?: Params,
    preserveParams: boolean = true
  ) => {
    const params = preserveParams
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams();

    if (extraParams) {
      Object.entries(extraParams).forEach(([key, value]) => {
        if (value === null || value === undefined) {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
    }

    return params.toString() ? `${url}?${params.toString()}` : url;
  };

  const push = (url: string, config: SmartRouterOptions = {}) => {
    router.push(buildUrl(url, config.extraParams, config.preserveParams), config.options);
  };

  const replace = (url: string, config: SmartRouterOptions = {}) => {
    router.replace(buildUrl(url, config.extraParams, config.preserveParams), config.options);
  };

  return { ...router, push, replace };
}
