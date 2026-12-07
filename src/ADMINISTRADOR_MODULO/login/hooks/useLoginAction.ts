import { useMutation } from "@tanstack/react-query";
import { loginAction } from "../actions/login.actions";

export const useLoginAction = () => {
  const mutation = useMutation({
    mutationFn: loginAction,
  });
  return mutation;
};
