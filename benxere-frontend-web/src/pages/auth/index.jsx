import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { signIn, signUp, getCurrentUser } from "../../utils/axios";
import Button from "../../components/core/button";

import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import LeftPanel from "./components/LeftPanel";

import { formVariants, panelVariants } from "./components/authConstants";
import { buildUserFromToken, getDashboardPathForRole, normalizeRole } from "../../utils/auth";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = async (values, isLogin) => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = isLogin ? await signIn(values) : await signUp(values);

      if (response?.result?.token) {
        const token = response.result.token;
        localStorage.setItem("token", token);

        const tokenUser = buildUserFromToken(token, { email: values.email });
        let user = tokenUser;

        try {
          const profile = await getCurrentUser();
          user = {
            ...tokenUser,
            ...profile,
            role: normalizeRole(profile?.role || tokenUser.role),
          };
        } catch (profileError) {
          console.error("Error fetching current user profile after login:", profileError);
        }

        localStorage.setItem("user", JSON.stringify(user));

        const redirectPath = getDashboardPathForRole(user.role);

        console.log(`Login successful. Role: ${user.role}, Redirecting to: ${redirectPath}`);
        setSuccessMessage("Đăng nhập thành công! Đang chuyển hướng...");

        setTimeout(() => {
          window.location.replace(redirectPath);
        }, 1000);
        return;
      }

      throw new Error("Login response missing token");
    } catch (error) {
      let errorMsg = "Đã xảy ra lỗi. Vui lòng thử lại.";
      const message = error.message;

      if (message) {
        switch (message) {
          case "User not existed":
            errorMsg = "Tài khoản không tồn tại. Vui lòng kiểm tra lại email.";
            break;
          case "Unauthenticated":
            errorMsg = "Sai mật khẩu. Vui lòng thử lại.";
            break;
          default:
            errorMsg = message;
        }
      }

      setErrorMessage(errorMsg);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <motion.div
        variants={panelVariants}
        initial="initial"
        animate="animate"
        className="mx-4 w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        <div className="flex flex-col md:flex-row">
          <LeftPanel activeTab={activeTab} isLoading={isLoading} />

          <div className="p-8 md:w-3/5 md:p-12">
            <div className="mb-8 flex gap-4">
              {["login", "signup"].map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? "primary" : "text"}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    relative overflow-hidden text-lg
                    ${activeTab === tab ? "scale-105 transform shadow-lg" : ""}
                  `}
                >
                  {tab === "login" ? "Đăng nhập" : "Đăng ký"}
                  {activeTab === tab && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                      layoutId="activeTab"
                    />
                  )}
                </Button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={formVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ type: "tween", duration: 0.3 }}
              >
                {activeTab === "login" ? (
                  <LoginForm
                    handleAuth={handleAuth}
                    errorMessage={errorMessage}
                    successMessage={successMessage}
                    isLoading={isLoading}
                  />
                ) : (
                  <SignupForm
                    handleAuth={handleAuth}
                    errorMessage={errorMessage}
                    successMessage={successMessage}
                    isLoading={isLoading}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
