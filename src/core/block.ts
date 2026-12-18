import Handlebars from "handlebars";

export interface BlockOwnProps {
  __children?: Array<{
    component: Block<object>;
    embed(node: DocumentFragment): void;
  }>;
  __refs?: Record<string, Element>;
}

type EventListType = Partial<
  Record<keyof HTMLElementEventMap, (e: Event) => void>
>;

const compiledTemplateCache = new Map<
  string,
  HandlebarsTemplateDelegate<unknown>
>();

export abstract class Block<Props extends BlockOwnProps = BlockOwnProps> {
  protected props = {} as Props;

  protected children: Block<object>[] = [];

  protected refs: Record<string, Element> = {};

  protected events: EventListType = {};

  private domElement: Element | null = null;

  protected abstract template: string;

  constructor(props: Props = {} as Props) {
    this.props = props;
  }

  public getElement(): Element | null {
    if (!this.domElement) {
      this.render();
    }
    return this.domElement;
  }

  public setProps(props: Partial<Props>) {
    const oldProps = this.props;
    this.props = {
      ...this.props,
      ...props,
      __children: [],
      __refs: {},
    } as Props;

    if (this.componentDidUpdate(oldProps, this.props)) {
      this.render();
    }
  }

  protected componentDidMount() {}

  protected componentWillUnmount() {}

  protected componentDidUpdate(oldProps: Props, newProps: Props) {
    // true если пропсы изменились, иначе false
    return Object.keys(newProps).some((key) => {
      if (key.startsWith("__")) {
        return false;
      }

      const propKey = key as keyof Props;
      return oldProps[propKey] !== newProps[propKey];
    });
  }

  protected render() {
    this.unmountComponent();
    const fragment = this.compile();
    if (this.domElement && fragment) {
      this.domElement.replaceWith(fragment);
    }
    this.domElement = fragment;
    this.mountComponent();
  }

  private mountComponent() {
    this.attachListeners();
    this.componentDidMount();
  }

  private unmountComponent() {
    if (this.domElement) {
      this.children.toReversed().forEach((child) => child.unmountComponent());

      this.componentWillUnmount();
      this.removeListeners();
    }
  }

  private attachListeners() {
    for (const eventName of Object.keys(this.events) as Array<
      keyof HTMLElementEventMap
    >) {
      const eventCallback = this.events[eventName];
      if (typeof eventCallback === "function" && this.domElement) {
        this.domElement.addEventListener(eventName, eventCallback);
      }
    }
  }

  private removeListeners() {
    for (const eventName of Object.keys(this.events) as Array<
      keyof HTMLElementEventMap
    >) {
      const eventCallback = this.events[eventName];
      if (typeof eventCallback === "function" && this.domElement) {
        this.domElement.removeEventListener(eventName, eventCallback);
      }
    }
  }

  private compile(): Element | null {
    let compileFunction = compiledTemplateCache.get(this.template);

    if (!compileFunction) {
      compileFunction = Handlebars.compile(this.template);
      compiledTemplateCache.set(this.template, compileFunction);
    }

    const html = compileFunction(this.props);
    const templateElement = document.createElement("template");
    templateElement.innerHTML = html;
    const fragment = templateElement.content;

    if (this.props.__children) {
      this.children = this.props.__children.map((child) => child.component);

      this.props.__children.forEach((child) => {
        child.embed(fragment);
      });
    }

    const defaultRefs = this.props?.__refs ?? {};
    this.refs = Array.from(fragment.querySelectorAll("[ref]")).reduce(
      (list, element) => {
        const key = element.getAttribute("ref") as string;
        list[key] = element as HTMLElement;
        element.removeAttribute("ref");
        return list;
      },
      defaultRefs,
    );

    return templateElement.content.firstElementChild;
  }
}
