import { Block } from "@/core/block";
import type { BlockOwnProps } from "@/core/block";
import template from "./error.hbs?raw";

interface ErrorPageProps extends BlockOwnProps {
  errorCode: number;
  errorMessage: string;
}

class ErrorPage extends Block<ErrorPageProps> {
  protected template = template;
}

export const notFoundPage = new ErrorPage({
  errorCode: 404,
  errorMessage: "Не туда попали",
});

export const serverErrorPage = new ErrorPage({
  errorCode: 500,
  errorMessage: "Мы уже фиксим",
});
