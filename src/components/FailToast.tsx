import { Transition } from "@headlessui/react";
import { XCircleIcon } from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/24/solid";
import cn from "classnames";
import { Fragment, useEffect } from "react";

interface Props {
  show: boolean;
  setShow: (open: boolean) => void;
  message?: string;
}

const TOAST_LENGTH_SHORT = 2000;
const TOAST_LENGTH_LONG = 3500;
const TOAST_LENGTH_VERY_LONG = 10000;

export const FailToast = (props: Props) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      props.setShow(false);
    }, TOAST_LENGTH_VERY_LONG);
    return () => clearTimeout(timer);
  }, [props]);

  return (
    <>
      {/* Global notification live region, render this permanently at the end of the document */}
      <div
        aria-live="assertive"
        className="pointer-events-none fixed inset-0 flex items-end px-4 py-6 sm:items-start sm:p-6"
      >
        <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
          {/* Notification panel, dynamically insert this into the live region when it needs to be displayed */}
          <Transition
            show={props.show}
            as={Fragment}
            enter="transition-[opacity,transform] duration-300 ease-out-strong"
            enterFrom="opacity-0 motion-safe:translate-y-2 motion-safe:sm:translate-x-2 motion-safe:sm:translate-y-0"
            enterTo="translate-y-0 opacity-100 sm:translate-x-0"
            leave="transition-opacity duration-150 ease-out-strong"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg bg-gray-700 shadow-lg ring-1 ring-black ring-opacity-5">
              <div className="p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <XCircleIcon
                      className="h-6 w-6 text-red-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="ml-3 w-0 flex-1 pt-0.5">
                    <p className="text-sm font-medium text-white">Erro</p>
                    <p className="mt-1 text-sm text-gray-400">
                      {props.message ??
                        "Houve um problema ao salvar sua miniatura."}{" "}
                      <a
                        href="https://wa.me/5592982100440/"
                        className="text-sm leading-6 underline hover:text-white"
                      >
                        Entre em contato com o desenvolvedor.
                      </a>
                    </p>
                  </div>
                  <div className="ml-4 flex flex-shrink-0">
                    <button
                      type="button"
                      className={cn(
                        "inline-flex rounded-md bg-gray-700 text-gray-400 hover:text-gray-300",
                        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                      )}
                      onClick={() => {
                        props.setShow(false);
                      }}
                    >
                      <span className="sr-only">Fechar</span>
                      <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </>
  );
};
