import { useState } from "react";
import axios from "axios";
import {
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";

const Weather = () => {
  const [cityName, setCityName] = useState("");
  const [weatherDetails, setWeatherDetails] = useState(null);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeatherData = async () => {
    if (!cityName) return alert("Please enter a city name");

    setIsLoading(true);
    setError("");
    setWeatherDetails(null);
    try {
      const URL = "https://api.openweathermap.org/data/2.5/weather?";
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
      const { data } = await axios(
        `${URL}q=${cityName}&appid=${API_KEY}&units=metric`,
      );
      setWeatherDetails(data);
    } catch (err) {
      setError("City Not found. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  console.log(weatherDetails);
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 8,
      }}
    >
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
        color="#1976d2"
        sx={{ mb: 4 }}
      >
        {" "}
        Weather App{" "}
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <TextField
          id="outlined-basic"
          label="Enter Your City Name"
          variant="outlined"
          onChange={(e) => {
            setCityName(e.target.value);
          }}
          sx={{ backgroundColor: "#fff", borderRadius: 1 }}
        />
        <Button color="info" onClick={getWeatherData} variant="contained">
          Get Weather
        </Button>
      </Box>

      {isloading && <CircularProgress color="primary" />}

      {error && (
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      )}

      {weatherDetails?.weather && (
        <Card
          sx={{
            minWidth: 320,
            boxShadow: 6,
            background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
            borderRadius: 4,
          }}
        >
          <CardContent sx={{ textAlign: "center" }}>
            <Typography variant="h4" fontWeight="bold" color="1F2933">
              {weatherDetails.name}, {weatherDetails.sys.country}
            </Typography>

            <Typography variant="h6" color="1F2933">
              {weatherDetails.weather?.[0]?.main},{" "}
              {weatherDetails.weather?.[0]?.description}
            </Typography>

            <Typography variant="h2" sx={{ my: 2 }} color="1F2933">
              {Math.round(weatherDetails.main?.temp)}°C
            </Typography>

            <Typography variant="body1" color="1F2933">
              Humidity: {weatherDetails.main.humidity}%
            </Typography>

            <Typography variant="body1" color="1F2933">
              Wind Speed: {weatherDetails.wind.speed} m/s
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Weather;
