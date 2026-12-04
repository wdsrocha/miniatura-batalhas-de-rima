import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Fragment, ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  children?: ReactNode;
}

// Gaveta que sobe da parte de baixo da tela (usada no celular). A altura vem
// do conteúdo, limitada à tela, e o conteúdo rola por dentro se não couber.
export function SlideOver(props: Props) {
  return (
    <Transition.Root show={props.open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={props.onClose}>
        <Transition.Child
          as={Fragment}
          enter="transition-opacity duration-500 ease-drawer"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-300 ease-drawer"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        </Transition.Child>

        <div className="fixed inset-x-0 bottom-0 flex max-h-[calc(100dvh-2rem)]">
          <Transition.Child
            as={Fragment}
            enter="transition-[opacity,transform] duration-500 ease-drawer"
            enterFrom="motion-safe:translate-y-full motion-reduce:opacity-0"
            enterTo="translate-y-0 opacity-100"
            leave="transition-[opacity,transform] duration-300 ease-drawer"
            leaveFrom="translate-y-0 opacity-100"
            leaveTo="motion-safe:translate-y-full motion-reduce:opacity-0"
          >
            <Dialog.Panel className="flex w-full flex-col rounded-t-xl bg-gray-700 shadow-xl">
              <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
                <Dialog.Title className="text-base font-semibold leading-6 text-white">
                  Cor de destaque
                </Dialog.Title>
                <button
                  type="button"
                  className="-mr-2 rounded-md p-2 text-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:text-gray-200"
                  onClick={props.onClose}
                >
                  <span className="sr-only">Fechar</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
                {props.children}
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
