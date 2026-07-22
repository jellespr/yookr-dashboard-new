export type WidgetLayout = {
  x?: number;
  y?: number;
  width: number;
  height: number;
  minHeight?: number;
};

export type TextWidget = {
  id: string;
  kind: "text";
  text: string;
  layout: WidgetLayout;
};

export type DashboardWidget = TextWidget;

export type WidgetLayoutChange = {
  id: string;
  layout: WidgetLayout;
};
