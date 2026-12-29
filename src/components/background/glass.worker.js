import { glassField } from "./glass";

let field;
self.onmessage = ({ data }) => {
  if (data.canvas) field = glassField(data.canvas);
  else field.update(data);
};
