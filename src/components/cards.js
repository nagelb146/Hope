import {
  CareContactCard,
  InformationCardGrid,
  OfficeContactActions,
  PdfAttachment,
  StaffProfileCard,
  YouthIcon,
} from "./react-components.jsx";
import { renderReact } from "./render-react.js";

export const youthIcon = renderReact(YouthIcon);

export function officeContactActions(props) {
  return renderReact(OfficeContactActions, props);
}

export function careContactCard(props = {}) {
  return renderReact(CareContactCard, props);
}

export function staffProfileCard(profile, officeEmail) {
  return renderReact(StaffProfileCard, { profile, officeEmail });
}

export function informationCardGrid(cards, options = {}) {
  return renderReact(InformationCardGrid, { cards, ...options });
}

export function pdfAttachment(props) {
  return renderReact(PdfAttachment, props);
}
