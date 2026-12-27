import { produce } from "immer";

import { ADD_TO_CART, REMOVE_FROM_CART, CLEAR_CART } from "./cartTypes";

const initialState = {
  items: [],
};

export default function cartReducer(state = initialState, action) {
  return produce(state, (draft) => {
    switch (action.type) {
      case ADD_TO_CART:
        const index = draft.items.findIndex(
          (el) => el.id === action.payload.id,
        );
        if (index === -1) {
          draft.items.push({
            ...action.payload,
            quantity: 1,
          });
        } else {
          draft.items[index].quantity += 1;
        }
        break;
      case REMOVE_FROM_CART:
        draft.items = draft.items.filter((el) => el.id !== action.payload);
        break;
      case CLEAR_CART:
        draft.items = [];
        break;
      default:
        break;
    }
  });
}
