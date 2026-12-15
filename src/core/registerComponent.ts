import Handlebars from "handlebars";
import type { HelperOptions } from "handlebars";
import type { Block, BlockOwnProps } from "@/core/block";

let uniqueId = 0;

interface ComponentConstructor<Props extends BlockOwnProps> {
  componentName: string;
  new (props: Props): Block<Props>;
}

export function registerComponent<Props extends BlockOwnProps>(
  Component: ComponentConstructor<Props>,
) {
  const dataAttribute = `data-component-hbs-id="${++uniqueId}"`;

  Handlebars.registerHelper(
    Component.componentName,
    function (this: unknown, { hash, data }: HelperOptions) {
      const component = new Component(hash as Props);

      if ("ref" in hash) {
        (data.root.__refs = data.root.__refs || {})[hash.ref] =
          component.getElement();
      }

      (data.root.__children = data.root.__children || []).push({
        component,
        embed(node: DocumentFragment) {
          const placeholder = node.querySelector(`[${dataAttribute}]`);
          if (!placeholder) {
            throw new Error(
              `Can't find data-id for component ${Component.componentName}`,
            );
          }

          const element = component.getElement();
          if (!element) {
            throw new Error("Component element is not created");
          }

          placeholder.replaceWith(element);
        },
      });

      return `<div ${dataAttribute}></div>`;
    },
  );
}
