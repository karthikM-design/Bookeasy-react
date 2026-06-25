"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TextField,
  Button,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  Card, CardContent, InputLabel, CardHeader, Grid, Stack, FormControlLabel, FormLabel, FormControl, CardMedia, Checkbox
} from "@mui/material";
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const [empCode, setEmpCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const passwordRef = useRef<HTMLInputElement>(null);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // Redirect if token exists
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      router.replace("/roles"); // or "/" depending on your main page
    }
  }, [router]);

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ EmpCode: empCode, Password: password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      // On login success, store token in sessionStorage
      sessionStorage.setItem("token", data.token);
      router.push("/roles"); // redirect to main page after login
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  return (
    <Grid
      container
      sx={{
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Left Section */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 4, md: 8 },
          backgroundColor: "#fff",
        }}
      >
        <Box sx={{ maxWidth: 400, width: "100%" }}>
          <Typography variant="h5" color="primary" fontWeight={600} mb={2}>
            BookEasy
          </Typography>

          <Typography variant="h3" fontWeight={700} mb={1}>
            Hello, Welcome Back 🤙🏻
          </Typography>

          <Typography color="text.secondary" mb={4}>
            Hey, welcome back to your Work place
          </Typography>

          <Box component="form">
            <FormControl fullWidth >
              <FormLabel sx={{ fontWeight: "550", marginBottom: "6px" }} htmlFor="empcode">
                Employee ID
              </FormLabel>
              <TextField
                onChange={(e) => setEmpCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    passwordRef.current?.focus(); // move to password field
                  }
                }}
                value={empCode}
                id="empcode"
                type="text"
                placeholder="ex:Emp 254785"
                autoFocus
                required
                variant="outlined"
                fullWidth
                sx={{ mb: 2 }}
              />
            </FormControl>

            <FormControl fullWidth >
              <FormLabel sx={{ fontWeight: "550", marginBottom: "6px" }} htmlFor="input-with-icon-adornment">
                Password
              </FormLabel>
              <TextField
                placeholder="Pass@12#45"
                variant="outlined"
                fullWidth
                inputRef={passwordRef}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleLogin(); // call login on enter
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />
            </FormControl>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              onClick={handleLogin}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Sign In
            </Button>

            <Typography variant="body2" align="center" mt={3}>
              Dont have an account?{" "}
              <Link href="#" color="primary" style={{ fontWeight: 600 }}>
                Sign Up
              </Link>
            </Typography>
          </Box>
        </Box>
      </Grid>

      {/* Right Section */}
      <Grid
        size={{ xs: 0, md: 6 }}
        sx={{
          background: "linear-gradient(135deg, #3385f0, #8c98f0)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: { xs: "80%", md: "100%" },
            height: { xs: 300, md: "100%" },
          }}
        >
          <Image
            src="/assets/images/co-workers-landing-page-concept.png"
            alt="Login Illustration"
            fill
            style={{ objectFit: "contain" }}
            priority
          />
        </Box>
      </Grid>
    </Grid>
  );
  // return (
  //         <Card variant="outlined">
  //            <CardMedia
  //       sx={{ height: 200 }}
  //       image="/assets/images/login-bg.jpg"
  //       title="green iguana"
  //     />
  //           {/* <Typography variant="h3" align="left">
  //             Login
  //           </Typography> */}
  //           <Box
  //             display="flex"
  //             flexDirection="column"
  //             gap={2}>
  //             {/* Emp Code */} 
  //             <FormControl>
  //               <FormLabel sx={{marginBottom:"6px"}} htmlFor="empcode">Employee Code</FormLabel>
  //               <TextField
  //                 onChange={(e) => setEmpCode(e.target.value)}
  //                 onKeyDown={(e) => {
  //                   if (e.key === "Enter") {
  //                     e.preventDefault();
  //                     passwordRef.current?.focus(); // move to password field
  //                   }
  //                 }}
  //                   value={empCode}
  //                 id="empcode"
  //                 type="text"
  //                 placeholder="ex: Emp 254785"
  //                 autoComplete="email"
  //                 autoFocus
  //                 required
  //                 fullWidth
  //                 variant="outlined"
  //               />
  //             </FormControl>
  //             {/* <TextField
  //               label="Emp Code"
  //               value={empCode}
  //               onChange={(e) => setEmpCode(e.target.value)}
  //               onKeyDown={(e) => {
  //                 if (e.key === "Enter") {
  //                   e.preventDefault();
  //                   passwordRef.current?.focus(); // move to password field
  //                 }
  //               }}
  //               fullWidth
  //             /> */}
  //             {/* Password */}
  //             <TextField
  //               inputRef={passwordRef}
  //               type={showPassword ? "text" : "password"}
  //               label="Password"
  //               value={password}
  //               onChange={(e) => setPassword(e.target.value)}
  //               onKeyDown={(e) => {
  //                 if (e.key === "Enter") {
  //                   e.preventDefault();
  //                   handleLogin(); // call login on enter
  //                 }
  //               }}
  //               fullWidth
  //               InputProps={{
  //                 endAdornment: (
  //                   <InputAdornment position="end">
  //                     <IconButton
  //                       onClick={() => setShowPassword(!showPassword)}
  //                       edge="end"
  //                     >
  //                       {showPassword ? <Visibility /> : <VisibilityOff />}
  //                     </IconButton>
  //                   </InputAdornment>
  //                 ),
  //               }}
  //             />
  //             {error && <Typography color="error">{error}</Typography>}
  //             <Button variant="contained" onClick={handleLogin} fullWidth>
  //               Login
  //             </Button>
  //           </Box>

  //         </Card>


  // );
};

export default LoginPage;
