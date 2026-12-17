import { createContext, useContext, useState } from "react";

export const AUTH_STEPS = Object.freeze({
  EMAIL: "email",
  MOBILE: "mobile",
  LOGIN: "login",
  SIGNUP: "signup",
  FORGOT_SENT: "forgot-sent",
  FORGOT_RESET: "forgot-reset",
  OTP: "otp",
  PROFILE: "profile",
});

const validSteps = new Set(Object.values(AUTH_STEPS));
const initialState = {
  step: AUTH_STEPS.EMAIL,
  email: "",
  mobile: "",
  isExistingUser: false,
  authMethod: null,
  profileDraft: {},
};

const AuthFlowContext = createContext(null);

export function AuthFlowProvider({ children }) {
  const [state, setState] = useState(initialState);

  function goTo(step) {
    if (!validSteps.has(step)) {
      throw new RangeError(`Unknown auth flow step: ${step}`);
    }

    setState((currentState) => ({ ...currentState, step }));
  }

  function completeAuth(method) {
    setState((currentState) => ({
      ...currentState,
      step: AUTH_STEPS.PROFILE,
      authMethod: method,
    }));
  }

  function setEmailStatus(email, isExistingUser) {
    setState((currentState) => ({
      ...currentState,
      email,
      isExistingUser,
    }));
  }

  function setMobile(mobile) {
    setState((currentState) => ({ ...currentState, mobile }));
  }

  function setProfileDraft(profileDraft) {
    setState((currentState) => ({
      ...currentState,
      profileDraft: { ...currentState.profileDraft, ...profileDraft },
    }));
  }

  function reset() {
    setState({ ...initialState, profileDraft: {} });
  }

  return (
    <AuthFlowContext.Provider
      value={{
        ...state,
        goTo,
        completeAuth,
        setEmailStatus,
        setMobile,
        setProfileDraft,
        reset,
      }}
    >
      {children}
    </AuthFlowContext.Provider>
  );
}

export function useAuthFlow() {
  const context = useContext(AuthFlowContext);
  if (context === null) {
    throw new Error("useAuthFlow must be used within an AuthFlowProvider");
  }

  return context;
}
