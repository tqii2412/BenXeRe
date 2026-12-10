import React from 'react';
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import InputField from "../../../components/core/form-controls/input-field";
import Button from "../../../components/core/button";
import Loader from "../../../components/core/loader";
import { SocialAuthButtons } from "../../../components/auth/social-auth-buttons";
import { loginSchema } from "./authConstants";
import ErrorMessage from './ErrorMessage';

const LoginForm = ({ handleAuth, errorMessage, successMessage, isLoading }) => {
  const navigate = useNavigate();
  
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={loginSchema}
      onSubmit={(values) => handleAuth(values, true)}
    >
      {({ isValid, dirty }) => (
        <Form className="space-y-6">
          <InputField
            name="email"
            label="Email"
            type="email"
            icon="envelope"
            placeholder="example@benxeso.vn"
            autoComplete="email"
          />
          <InputField
            name="password"
            label="Mật khẩu"
            type="password"
            icon="lock"
            placeholder="••••••••"
            autoComplete="current-password"
          />
          
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="form-checkbox text-blue-500" />
              <span className="text-sm text-gray-600">Ghi nhớ đăng nhập</span>
            </label>
            <button 
              type="button" 
              onClick={() => navigate("/auth/forgot-password")}
              className="text-blue-600 text-sm hover:underline"
            >
              Quên mật khẩu?
            </button>
          </div>

          {errorMessage && <ErrorMessage errorMessage={errorMessage} />}
          
          {successMessage && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">{successMessage}</p>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={!isValid || !dirty || isLoading}
            className="w-full justify-center group"
          >
            {isLoading ? (
              <Loader className="text-white" />
            ) : (
              <span className="group-hover:transform group-hover:translate-x-1 transition-transform">
                Đăng nhập
              </span>
            )}
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-white text-sm text-gray-500">
                hoặc đăng nhập với
              </span>
            </div>
          </div>

          <SocialAuthButtons />
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;