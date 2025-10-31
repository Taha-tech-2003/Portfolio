"use client";
import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ExternalLink,
  Github,
  Music,
  Sun,
  Linkedin,
} from "lucide-react";
import clsx from "clsx";
import Lottie from "react-lottie-player";
import LikeAnimation from "../../assets/likeAnimation.json";
import Tooltip from "../component/tooltip";

export default function TechStack() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [daysData, setDaysData] = useState([]);

  const sections = [
    { href: "", name: "Introduction" },
    { href: "tech-stack", name: "Skills" },
    { href: "Projects", name: "Projects" },
    { href: "stats", name: "Git Stats" },
  ];

  const months = [
    "Nov",
    "Dec",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
  ];

  useEffect(() => {
    const gitData = [
      {
        "number": 3,
        "text": "3 contributions on november 1"
      },
      {
        "number": 3,
        "text": "3 contributions on november 2"
      },
      {
        "number": 3,
        "text": "3 contributions on november 3"
      },
      {
        "number": 3,
        "text": "3 contributions on november 4"
      },
      {
        "number": 3,
        "text": "3 contributions on november 5"
      },
      {
        "number": 3,
        "text": "3 contributions on november 6"
      },
      {
        "number": 3,
        "text": "3 contributions on november 7"
      },
      {
        "number": 3,
        "text": "3 contributions on november 8"
      },
      {
        "number": 3,
        "text": "3 contributions on november 9"
      },
      {
        "number": 2,
        "text": "3 contributions on november 10"
      },
      {
        "number": 3,
        "text": "3 contributions on november 11"
      },
      {
        "number": 3,
        "text": "3 contributions on november 12"
      },
      {
        "number": 3,
        "text": "3 contributions on november 13"
      },
      {
        "number": 2,
        "text": "2 contributions on november 14"
      },
      {
        "number": 2,
        "text": "2 contributions on november 15"
      },
      {
        "number": 2,
        "text": "2 contributions on november 16"
      },
      {
        "number": 2,
        "text": "2 contributions on november 17"
      },
      {
        "number": 3,
        "text": "3 contributions on november 18"
      },
      {
        "number": 3,
        "text": "3 contribution on november 19"
      },
      {
        "number": 3,
        "text": "3 contributions on november 20"
      },
      {
        "number": 1,
        "text": "1 contributions on november 21"
      },
      {
        "number": 3,
        "text": "3 contributions on november 22"
      },
      {
        "number": 2,
        "text": "2 contributions on november 23"
      },
      {
        "number": 2,
        "text": "2 contributions on november 24"
      },
      {
        "number": 1,
        "text": "1 contributions on november 25"
      },
      {
        "number": 3,
        "text": "3 contributions on november 26"
      },
      {
        "number": 3,
        "text": "3 contributions on november 27"
      },
      {
        "number": 4,
        "text": "4 contributions on november 28"
      },
      {
        "number": 4,
        "text": "4 contributions on november 29"
      },
      {
        "number": 4,
        "text": "4 contributions on november 30"
      },
      {
        "number": 1,
        "text": "1 contributions on december 1"
      },
      {
        "number": 2,
        "text": "2 contributions on december 2"
      },
      {
        "number": 4,
        "text": "4 contributions on december 3"
      },
      {
        "number": 4,
        "text": "4 contributions on december 4"
      },
      {
        "number": 2,
        "text": "2 contributions on december 5"
      },
      {
        "number": 0,
        "text": "0 contributions on december 6"
      },
      {
        "number": 2,
        "text": "2 contributions on december 7"
      },
      {
        "number": 4,
        "text": "4 contributions on december 8"
      },
      {
        "number": 0,
        "text": "0 contributions on december 9"
      },
      {
        "number": 4,
        "text": "4 contributions on december 10"
      },
      {
        "number": 0,
        "text": "0 contributions on december 11"
      },
      {
        "number": 0,
        "text": "0 contributions on december 12"
      },
      {
        "number": 0,
        "text": "0 contributions on december 13"
      },
      {
        "number": 3,
        "text": "3 contributions on december 14"
      },
      {
        "number": 4,
        "text": "4 contributions on december 15"
      },
      {
        "number": 0,
        "text": "0 contributions on december 16"
      },
      {
        "number": 4,
        "text": "4 contributions on december 17"
      },
      {
        "number": 4,
        "text": "4 contributions on december 18"
      },
      {
        "number": 0,
        "text": "0 contributions on december 19"
      },
      {
        "number": 0,
        "text": "0 contributions on december 20"
      },
      {
        "number": 2,
        "text": "2 contributions on december 21"
      },
      {
        "number": 2,
        "text": "2 contributions on december 22"
      },
      {
        "number": 2,
        "text": "2 contributions on december 23"
      },
      {
        "number": 2,
        "text": "2 contributions on december 24"
      },
      {
        "number": 2,
        "text": "2 contributions on december 25"
      },
      {
        "number": 2,
        "text": "2 contributions on december 26"
      },
      {
        "number": 0,
        "text": "0 contributions on december 27"
      },
      {
        "number": 4,
        "text": "4 contributions on december 28"
      },
      {
        "number": 0,
        "text": "0 contributions on december 29"
      },
      {
        "number": 2,
        "text": "2 contributions on december 30"
      },
      {
        "number": 1,
        "text": "1 contribution on december 31"
      },
      {
        "number": 0,
        "text": "0 contributions on january 1"
      },
      {
        "number": 3,
        "text": "3 contributions on january 2"
      },
      {
        "number": 0,
        "text": "0 contributions on january 3"
      },
      {
        "number": 1,
        "text": "1 contribution on january 4"
      },
      {
        "number": 3,
        "text": "3 contributions on january 5"
      },
      {
        "number": 4,
        "text": "4 contributions on january 6"
      },
      {
        "number": 4,
        "text": "4 contributions on january 7"
      },
      {
        "number": 0,
        "text": "0 contributions on january 8"
      },
      {
        "number": 0,
        "text": "0 contributions on january 9"
      },
      {
        "number": 4,
        "text": "4 contributions on january 10"
      },
      {
        "number": 4,
        "text": "4 contributions on january 11"
      },
      {
        "number": 4,
        "text": "4 contributions on january 12"
      },
      {
        "number": 3,
        "text": "3 contributions on january 13"
      },
      {
        "number": 0,
        "text": "0 contributions on january 14"
      },
      {
        "number": 1,
        "text": "1 contribution on january 15"
      },
      {
        "number": 4,
        "text": "4 contributions on january 16"
      },
      {
        "number": 0,
        "text": "0 contributions on january 17"
      },
      {
        "number": 4,
        "text": "4 contributions on january 18"
      },
      {
        "number": 3,
        "text": "3 contributions on january 19"
      },
      {
        "number": 0,
        "text": "0 contributions on january 20"
      },
      {
        "number": 0,
        "text": "0 contributions on january 21"
      },
      {
        "number": 3,
        "text": "3 contributions on january 22"
      },
      {
        "number": 4,
        "text": "4 contributions on january 23"
      },
      {
        "number": 3,
        "text": "3 contributions on january 24"
      },
      {
        "number": 4,
        "text": "4 contributions on january 25"
      },
      {
        "number": 3,
        "text": "3 contributions on january 26"
      },
      {
        "number": 0,
        "text": "0 contributions on january 27"
      },
      {
        "number": 2,
        "text": "2 contributions on january 28"
      },
      {
        "number": 0,
        "text": "0 contributions on january 29"
      },
      {
        "number": 2,
        "text": "2 contributions on january 30"
      },
      {
        "number": 3,
        "text": "3 contributions on january 31"
      },
      {
        "number": 0,
        "text": "0 contributions on february 1"
      },
      {
        "number": 2,
        "text": "2 contributions on february 2"
      },
      {
        "number": 0,
        "text": "0 contributions on february 3"
      },
      {
        "number": 0,
        "text": "0 contributions on february 4"
      },
      {
        "number": 0,
        "text": "0 contributions on february 5"
      },
      {
        "number": 0,
        "text": "0 contributions on february 6"
      },
      {
        "number": 3,
        "text": "3 contributions on february 7"
      },
      {
        "number": 0,
        "text": "0 contributions on february 8"
      },
      {
        "number": 2,
        "text": "2 contributions on february 9"
      },
      {
        "number": 0,
        "text": "0 contributions on february 10"
      },
      {
        "number": 4,
        "text": "4 contributions on february 11"
      },
      {
        "number": 0,
        "text": "0 contributions on february 12"
      },
      {
        "number": 0,
        "text": "0 contributions on february 13"
      },
      {
        "number": 0,
        "text": "0 contributions on february 14"
      },
      {
        "number": 0,
        "text": "0 contributions on february 15"
      },
      {
        "number": 0,
        "text": "0 contributions on february 16"
      },
      {
        "number": 0,
        "text": "0 contributions on february 17"
      },
      {
        "number": 4,
        "text": "4 contributions on february 18"
      },
      {
        "number": 0,
        "text": "0 contributions on february 19"
      },
      {
        "number": 0,
        "text": "0 contributions on february 20"
      },
      {
        "number": 0,
        "text": "0 contributions on february 21"
      },
      {
        "number": 0,
        "text": "0 contributions on february 22"
      },
      {
        "number": 2,
        "text": "2 contributions on february 23"
      },
      {
        "number": 0,
        "text": "0 contributions on february 24"
      },
      {
        "number": 3,
        "text": "3 contributions on february 25"
      },
      {
        "number": 0,
        "text": "0 contributions on february 26"
      },
      {
        "number": 0,
        "text": "0 contributions on february 27"
      },
      {
        "number": 0,
        "text": "0 contributions on february 28"
      },
      {
        "number": 2,
        "text": "2 contributions on march 1"
      },
      {
        "number": 4,
        "text": "4 contributions on march 2"
      },
      {
        "number": 4,
        "text": "4 contributions on march 3"
      },
      {
        "number": 2,
        "text": "2 contributions on march 4"
      },
      {
        "number": 0,
        "text": "0 contributions on march 5"
      },
      {
        "number": 0,
        "text": "0 contributions on march 6"
      },
      {
        "number": 1,
        "text": "1 contribution on march 7"
      },
      {
        "number": 0,
        "text": "0 contributions on march 8"
      },
      {
        "number": 0,
        "text": "0 contributions on march 9"
      },
      {
        "number": 0,
        "text": "0 contributions on march 10"
      },
      {
        "number": 4,
        "text": "4 contributions on march 11"
      },
      {
        "number": 3,
        "text": "3 contributions on march 12"
      },
      {
        "number": 0,
        "text": "0 contributions on march 13"
      },
      {
        "number": 0,
        "text": "0 contributions on march 14"
      },
      {
        "number": 0,
        "text": "0 contributions on march 15"
      },
      {
        "number": 4,
        "text": "4 contributions on march 16"
      },
      {
        "number": 0,
        "text": "0 contributions on march 17"
      },
      {
        "number": 0,
        "text": "0 contributions on march 18"
      },
      {
        "number": 2,
        "text": "2 contributions on march 19"
      },
      {
        "number": 0,
        "text": "0 contributions on march 20"
      },
      {
        "number": 1,
        "text": "1 contribution on march 21"
      },
      {
        "number": 4,
        "text": "4 contributions on march 22"
      },
      {
        "number": 0,
        "text": "0 contributions on march 23"
      },
      {
        "number": 4,
        "text": "4 contributions on march 24"
      },
      {
        "number": 0,
        "text": "0 contributions on march 25"
      },
      {
        "number": 1,
        "text": "1 contribution on march 26"
      },
      {
        "number": 0,
        "text": "0 contributions on march 27"
      },
      {
        "number": 2,
        "text": "2 contributions on march 28"
      },
      {
        "number": 0,
        "text": "0 contributions on march 29"
      },
      {
        "number": 3,
        "text": "3 contributions on march 30"
      },
      {
        "number": 0,
        "text": "0 contributions on march 31"
      },
      {
        "number": 0,
        "text": "0 contributions on april 1"
      },
      {
        "number": 0,
        "text": "0 contributions on april 2"
      },
      {
        "number": 0,
        "text": "0 contributions on april 3"
      },
      {
        "number": 2,
        "text": "2 contributions on april 4"
      },
      {
        "number": 4,
        "text": "4 contributions on april 5"
      },
      {
        "number": 0,
        "text": "0 contributions on april 6"
      },
      {
        "number": 0,
        "text": "0 contributions on april 7"
      },
      {
        "number": 1,
        "text": "1 contribution on april 8"
      },
      {
        "number": 0,
        "text": "0 contributions on april 9"
      },
      {
        "number": 0,
        "text": "0 contributions on april 10"
      },
      {
        "number": 4,
        "text": "4 contributions on april 11"
      },
      {
        "number": 0,
        "text": "0 contributions on april 12"
      },
      {
        "number": 0,
        "text": "0 contributions on april 13"
      },
      {
        "number": 0,
        "text": "0 contributions on april 14"
      },
      {
        "number": 3,
        "text": "3 contributions on april 15"
      },
      {
        "number": 0,
        "text": "0 contributions on april 16"
      },
      {
        "number": 4,
        "text": "4 contributions on april 17"
      },
      {
        "number": 4,
        "text": "4 contributions on april 18"
      },
      {
        "number": 2,
        "text": "2 contributions on april 19"
      },
      {
        "number": 3,
        "text": "3 contributions on april 20"
      },
      {
        "number": 1,
        "text": "1 contribution on april 21"
      },
      {
        "number": 1,
        "text": "1 contribution on april 22"
      },
      {
        "number": 0,
        "text": "0 contributions on april 23"
      },
      {
        "number": 3,
        "text": "3 contributions on april 24"
      },
      {
        "number": 4,
        "text": "4 contributions on april 25"
      },
      {
        "number": 0,
        "text": "0 contributions on april 26"
      },
      {
        "number": 4,
        "text": "4 contributions on april 27"
      },
      {
        "number": 3,
        "text": "3 contributions on april 28"
      },
      {
        "number": 2,
        "text": "2 contributions on april 29"
      },
      {
        "number": 4,
        "text": "4 contributions on april 30"
      },
      {
        "number": 0,
        "text": "0 contributions on may 1"
      },
      {
        "number": 2,
        "text": "2 contributions on may 2"
      },
      {
        "number": 0,
        "text": "0 contributions on may 3"
      },
      {
        "number": 2,
        "text": "2 contributions on may 4"
      },
      {
        "number": 2,
        "text": "2 contributions on may 5"
      },
      {
        "number": 1,
        "text": "1 contribution on may 6"
      },
      {
        "number": 3,
        "text": "3 contributions on may 7"
      },
      {
        "number": 4,
        "text": "4 contributions on may 8"
      },
      {
        "number": 0,
        "text": "0 contributions on may 9"
      },
      {
        "number": 4,
        "text": "4 contributions on may 10"
      },
      {
        "number": 2,
        "text": "2 contributions on may 11"
      },
      {
        "number": 1,
        "text": "1 contribution on may 12"
      },
      {
        "number": 1,
        "text": "1 contribution on may 13"
      },
      {
        "number": 4,
        "text": "4 contributions on may 14"
      },
      {
        "number": 3,
        "text": "3 contributions on may 15"
      },
      {
        "number": 1,
        "text": "1 contribution on may 16"
      },
      {
        "number": 0,
        "text": "0 contributions on may 17"
      },
      {
        "number": 0,
        "text": "0 contributions on may 18"
      },
      {
        "number": 3,
        "text": "3 contributions on may 19"
      },
      {
        "number": 4,
        "text": "4 contributions on may 20"
      },
      {
        "number": 3,
        "text": "3 contributions on may 21"
      },
      {
        "number": 4,
        "text": "4 contributions on may 22"
      },
      {
        "number": 4,
        "text": "4 contributions on may 23"
      },
      {
        "number": 4,
        "text": "4 contributions on may 24"
      },
      {
        "number": 4,
        "text": "4 contributions on may 25"
      },
      {
        "number": 0,
        "text": "0 contributions on may 26"
      },
      {
        "number": 3,
        "text": "3 contributions on may 27"
      },
      {
        "number": 4,
        "text": "4 contributions on may 28"
      },
      {
        "number": 3,
        "text": "3 contributions on may 29"
      },
      {
        "number": 3,
        "text": "3 contributions on may 30"
      },
      {
        "number": 4,
        "text": "4 contributions on may 31"
      },
      {
        "number": 2,
        "text": "2 contributions on june 1"
      },
      {
        "number": 4,
        "text": "4 contributions on june 2"
      },
      {
        "number": 2,
        "text": "2 contributions on june 3"
      },
      {
        "number": 0,
        "text": "0 contributions on june 4"
      },
      {
        "number": 3,
        "text": "3 contributions on june 5"
      },
      {
        "number": 3,
        "text": "3 contributions on june 6"
      },
      {
        "number": 0,
        "text": "0 contributions on june 7"
      },
      {
        "number": 4,
        "text": "4 contributions on june 8"
      },
      {
        "number": 0,
        "text": "0 contributions on june 9"
      },
      {
        "number": 4,
        "text": "4 contributions on june 10"
      },
      {
        "number": 4,
        "text": "4 contributions on june 11"
      },
      {
        "number": 3,
        "text": "3 contributions on june 12"
      },
      {
        "number": 3,
        "text": "3 contributions on june 13"
      },
      {
        "number": 4,
        "text": "4 contributions on june 14"
      },
      {
        "number": 4,
        "text": "4 contributions on june 15"
      },
      {
        "number": 2,
        "text": "2 contributions on june 16"
      },
      {
        "number": 4,
        "text": "4 contributions on june 17"
      },
      {
        "number": 2,
        "text": "2 contributions on june 18"
      },
      {
        "number": 3,
        "text": "3 contributions on june 19"
      },
      {
        "number": 3,
        "text": "3 contributions on june 20"
      },
      {
        "number": 3,
        "text": "3 contributions on june 21"
      },
      {
        "number": 1,
        "text": "1 contribution on june 22"
      },
      {
        "number": 3,
        "text": "3 contributions on june 23"
      },
      {
        "number": 2,
        "text": "2 contributions on june 24"
      },
      {
        "number": 1,
        "text": "1 contribution on june 25"
      },
      {
        "number": 3,
        "text": "3 contributions on june 26"
      },
      {
        "number": 1,
        "text": "1 contribution on june 27"
      },
      {
        "number": 4,
        "text": "4 contributions on june 28"
      },
      {
        "number": 2,
        "text": "2 contributions on june 29"
      },
      {
        "number": 3,
        "text": "3 contributions on june 30"
      },
      {
        "number": 3,
        "text": "3 contributions on july 1"
      },
      {
        "number": 2,
        "text": "2 contributions on july 2"
      },
      {
        "number": 4,
        "text": "4 contributions on july 3"
      },
      {
        "number": 4,
        "text": "4 contributions on july 4"
      },
      {
        "number": 4,
        "text": "4 contributions on july 5"
      },
      {
        "number": 3,
        "text": "3 contributions on july 6"
      },
      {
        "number": 4,
        "text": "4 contributions on july 7"
      },
      {
        "number": 4,
        "text": "4 contributions on july 8"
      },
      {
        "number": 1,
        "text": "1 contribution on july 9"
      },
      {
        "number": 0,
        "text": "0 contributions on july 10"
      },
      {
        "number": 0,
        "text": "0 contributions on july 11"
      },
      {
        "number": 0,
        "text": "0 contributions on july 12"
      },
      {
        "number": 3,
        "text": "3 contributions on july 13"
      },
      {
        "number": 2,
        "text": "2 contributions on july 14"
      },
      {
        "number": 3,
        "text": "3 contributions on july 15"
      },
      {
        "number": 4,
        "text": "4 contributions on july 16"
      },
      {
        "number": 2,
        "text": "2 contributions on july 17"
      },
      {
        "number": 4,
        "text": "4 contributions on july 18"
      },
      {
        "number": 0,
        "text": "0 contributions on july 19"
      },
      {
        "number": 0,
        "text": "0 contributions on july 20"
      },
      {
        "number": 4,
        "text": "4 contributions on july 21"
      },
      {
        "number": 4,
        "text": "4 contributions on july 22"
      },
      {
        "number": 3,
        "text": "3 contributions on july 23"
      },
      {
        "number": 0,
        "text": "0 contributions on july 24"
      },
      {
        "number": 4,
        "text": "4 contributions on july 25"
      },
      {
        "number": 4,
        "text": "4 contributions on july 26"
      },
      {
        "number": 4,
        "text": "4 contributions on july 27"
      },
      {
        "number": 4,
        "text": "4 contributions on july 28"
      },
      {
        "number": 2,
        "text": "2 contributions on july 29"
      },
      {
        "number": 4,
        "text": "4 contributions on july 30"
      },
      {
        "number": 4,
        "text": "4 contributions on july 31"
      },
      {
        "number": 3,
        "text": "3 contributions on august 1"
      },
      {
        "number": 3,
        "text": "3 contributions on august 2"
      },
      {
        "number": 4,
        "text": "4 contributions on august 3"
      },
      {
        "number": 1,
        "text": "1 contribution on august 4"
      },
      {
        "number": 1,
        "text": "1 contribution on august 5"
      },
      {
        "number": 4,
        "text": "4 contributions on august 6"
      },
      {
        "number": 3,
        "text": "3 contributions on august 7"
      },
      {
        "number": 4,
        "text": "4 contributions on august 8"
      },
      {
        "number": 3,
        "text": "3 contributions on august 9"
      },
      {
        "number": 3,
        "text": "3 contributions on august 10"
      },
      {
        "number": 4,
        "text": "4 contributions on august 11"
      },
      {
        "number": 2,
        "text": "2 contributions on august 12"
      },
      {
        "number": 4,
        "text": "4 contributions on august 13"
      },
      {
        "number": 4,
        "text": "4 contributions on august 14"
      },
      {
        "number": 3,
        "text": "3 contributions on august 15"
      },
      {
        "number": 2,
        "text": "2 contributions on august 16"
      },
      {
        "number": 4,
        "text": "4 contributions on august 17"
      },
      {
        "number": 4,
        "text": "4 contributions on august 18"
      },
      {
        "number": 1,
        "text": "1 contribution on august 19"
      },
      {
        "number": 3,
        "text": "3 contributions on august 20"
      },
      {
        "number": 2,
        "text": "2 contributions on august 21"
      },
      {
        "number": 3,
        "text": "3 contributions on august 22"
      },
      {
        "number": 2,
        "text": "2 contributions on august 23"
      },
      {
        "number": 2,
        "text": "2 contributions on august 24"
      },
      {
        "number": 3,
        "text": "3 contributions on august 25"
      },
      {
        "number": 2,
        "text": "2 contributions on august 26"
      },
      {
        "number": 1,
        "text": "1 contribution on august 27"
      },
      {
        "number": 4,
        "text": "4 contributions on august 28"
      },
      {
        "number": 4,
        "text": "4 contributions on august 29"
      },
      {
        "number": 2,
        "text": "2 contributions on august 30"
      },
      {
        "number": 1,
        "text": "1 contribution on august 31"
      },
      {
        "number": 4,
        "text": "4 contributions on september 1"
      },
      {
        "number": 4,
        "text": "4 contributions on september 2"
      },
      {
        "number": 2,
        "text": "2 contributions on september 3"
      },
      {
        "number": 1,
        "text": "1 contribution on september 4"
      },
      {
        "number": 4,
        "text": "4 contributions on september 5"
      },
      {
        "number": 3,
        "text": "3 contributions on september 6"
      },
      {
        "number": 0,
        "text": "0 contributions on september 7"
      },
      {
        "number": 4,
        "text": "4 contributions on september 8"
      },
      {
        "number": 2,
        "text": "2 contributions on september 9"
      },
      {
        "number": 4,
        "text": "4 contributions on september 10"
      },
      {
        "number": 0,
        "text": "0 contributions on september 11"
      },
      {
        "number": 4,
        "text": "4 contributions on september 12"
      },
      {
        "number": 2,
        "text": "2 contributions on september 13"
      },
      {
        "number": 4,
        "text": "4 contributions on september 14"
      },
      {
        "number": 4,
        "text": "4 contributions on september 15"
      },
      {
        "number": 3,
        "text": "3 contributions on september 16"
      },
      {
        "number": 3,
        "text": "3 contributions on september 17"
      },
      {
        "number": 2,
        "text": "2 contributions on september 18"
      },
      {
        "number": 2,
        "text": "2 contributions on september 19"
      },
      {
        "number": 3,
        "text": "3 contributions on september 20"
      },
      {
        "number": 4,
        "text": "4 contributions on september 21"
      },
      {
        "number": 4,
        "text": "4 contributions on september 22"
      },
      {
        "number": 1,
        "text": "1 contribution on september 23"
      },
      {
        "number": 0,
        "text": "0 contributions on september 24"
      },
      {
        "number": 4,
        "text": "4 contributions on september 25"
      },
      {
        "number": 3,
        "text": "3 contributions on september 26"
      },
      {
        "number": 1,
        "text": "1 contribution on september 27"
      },
      {
        "number": 0,
        "text": "0 contributions on september 28"
      },
      {
        "number": 1,
        "text": "1 contribution on september 29"
      },
      {
        "number": 1,
        "text": "1 contribution on september 30"
      },
      {
        "number": 3,
        "text": "3 contributions on october 1"
      },
      {
        "number": 4,
        "text": "4 contributions on october 2"
      },
      {
        "number": 1,
        "text": "1 contribution on october 3"
      },
      {
        "number": 3,
        "text": "3 contributions on october 4"
      },
      {
        "number": 3,
        "text": "3 contributions on october 5"
      },
      {
        "number": 4,
        "text": "4 contributions on october 6"
      },
      {
        "number": 0,
        "text": "0 contributions on october 7"
      },
      {
        "number": 3,
        "text": "3 contributions on october 8"
      },
      {
        "number": 4,
        "text": "4 contributions on october 9"
      },
      {
        "number": 4,
        "text": "4 contributions on october 10"
      },
      {
        "number": 1,
        "text": "1 contribution on october 11"
      },
      {
        "number": 4,
        "text": "4 contributions on october 12"
      },
      {
        "number": 2,
        "text": "2 contributions on october 13"
      },
      {
        "number": 3,
        "text": "3 contributions on october 14"
      },
      {
        "number": 0,
        "text": "0 contributions on october 15"
      },
      {
        "number": 3,
        "text": "3 contributions on october 16"
      },
      {
        "number": 3,
        "text": "3 contributions on october 17"
      },
      {
        "number": 4,
        "text": "4 contributions on october 18"
      },
      {
        "number": 3,
        "text": "3 contributions on october 19"
      },
      {
        "number": 4,
        "text": "4 contributions on october 20"
      },
      {
        "number": 0,
        "text": "0 contributions on october 21"
      },
      {
        "number": 4,
        "text": "4 contributions on october 22"
      },
      {
        "number": 2,
        "text": "2 contributions on october 23"
      },
      {
        "number": 1,
        "text": "1 contribution on october 24"
      },
      {
        "number": 3,
        "text": "3 contributions on october 25"
      },
      {
        "number": 0,
        "text": "0 contributions on october 26"
      },
      {
        "number": 3,
        "text": "3 contributions on october 27"
      },
      {
        "number": 2,
        "text": "2 contributions on october 28"
      },
      {
        "number": 4,
        "text": "4 contributions on october 29"
      },
      {
        "number": 0,
        "text": "0 contributions on october 30"
      },
      {
        "number": 4,
        "text": "4 contributions on october 31"
      }
    ];

    setDaysData(gitData);
  }, []);

  const weeksData = [];
  for (let i = 0; i < daysData.length; i += 7) {
    weeksData.push(daysData.slice(i, i + 7));
  }

  // Color classes
  const getColor = (val) =>
    clsx(
      "w-3 h-3 rounded-sm transition-all transform hover:scale-110 cursor-pointer duration-200",
      {
        "bg-[#4a4a4a] hover:backdrop-blur-sm":
          val === 0,
        "bg-[#0e4429] hover:shadow-[0_0_10px_2px_rgba(38,166,65,0.5)] hover:backdrop-blur-sm":
          val === 1,
        "bg-[#006d32] hover:shadow-[0_0_10px_3px_rgba(0,109,50,0.6)] hover:backdrop-blur-sm":
          val === 2,
        "bg-[#26a641] hover:shadow-[0_0_10px_3px_rgba(38,166,65,0.7)] hover:backdrop-blur-sm":
          val === 3,
        "bg-[#39d353] hover:shadow-[0_0_10px_4px_rgba(57,211,83,0.8)] hover:backdrop-blur-sm":
          val === 4,
      }
    );

  return (
    <div className=" min-h-screen bg-black text-gray-300 flex flex-col">
      {/* --- Header Desktop --- */}
      <header className="hidden lg:flex sticky top-0 left-0 right-0 bg-black border-b border-gray-800 px-6 py-3 z-50 items-center gap-6">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M13 5H19V11" />
            <path d="M19 5L5 19" />
          </svg>
          <span className="text-white font-semibold text-sm">tahatahir.dev</span>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="#"
            className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            Resume <ExternalLink size={12} />
          </a>
        </div>

        <div className="flex-1 max-w-md mx-4 ml-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search sections..."
              className="w-full bg-gray-900 text-gray-300 text-sm px-4 py-2 rounded-md border border-gray-800 focus:outline-none focus:border-gray-700 placeholder-gray-500"
            />
            <span className="absolute right-2 top-2 text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded border border-gray-700">
              ⌘ K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {[Music, Sun, Github, Linkedin].map((Icon, idx) => (
            <div
              key={idx}
              className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer"
            >
              <Icon
                size={18}
                className="text-gray-400 group-hover:text-emerald-900 transition-colors"
              />
            </div>
          ))}
        </div>
      </header>

      {/* --- Header Mobile --- */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-black border-b border-gray-800 px-4 py-4 flex items-center justify-between z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="flex gap-4">
          {[Music, Sun, Github].map((Icon, idx) => (
            <Icon
              key={idx}
              size={20}
              className="text-gray-400 hover:text-white cursor-pointer"
            />
          ))}
        </div>
      </header>

      {/* --- Mobile Menu --- */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black z-40 pt-20 px-4">
          <nav className="space-y-1">
            {sections.map((section) => (
              <a
                key={section.href}
                href={`/${section.href.toLowerCase().replace(/\s+/g, "-")}`}
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {section.name}
              </a>
            ))}
          </nav>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:flex fixed left-0 top-[57px] h-[calc(100vh-57px)] w-64 bg-black border-r border-gray-800 flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            <h3 className="text-white font-semibold text-sm mb-3">Sections</h3>
            <nav className="space-y-1">
              {sections.map((section, idx) => (
                <a
                  key={section.href}
                  href={`/${section.href.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${idx === 0
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                >
                  {section.name}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* --- Main --- */}
        <div className="lg:ml-64 flex flex-col flex-1 min-h-screen">
          <main className="flex-1 pt-16 lg:pt-0 px-6 lg:px-20">
            <div className="py-12 lg:py-20">
              <div className="flex flex-col items-left mx-auto">
                <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-2 leading-tight">
                  GitHub Activity Overview
                </h1>
                <h2
                  style={{ color: "#9f9fa9" }}
                  className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight geist"
                >
                  A clear snapshot of my coding habits and milestones.
                </h2>

                {/* --- Heatmap --- */}
                <div className="p-4 bg-gray-900 border border-gray-800 rounded text-gray-300 text-sm">
                  <div className="flex justify-between space-x-2 mb-3">
                    {months.map((m, i) => (
                      <div key={i} className="text-xs w-6 text-center">
                        {m}
                      </div>
                    ))}
                  </div>

                  <div className="flex w-full">
                    {weeksData.map((week, weekIdx) => (
                      <div
                        key={weekIdx}
                        className="flex flex-col space-y-2 mr-1 w-full"
                        style={{
                          animation: `fadeInUp 0.5s ease-out ${weekIdx * 0.01}s both`,
                        }}
                      >
                        {week.map((dayVal, dayIdx) => (
                          <Tooltip key={dayIdx} text={dayVal.text}>
                            <div style={{ height: 20, width: 20 }} key={dayIdx} className={getColor(dayVal.number)} />
                          </Tooltip>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs mt-3 flex items-center">
                    <span className="mr-2 cursor-pointer">Less</span>
                    <div className="flex space-x-1 items-center">
                      {[0, 1, 2, 3, 4].map((v) => (
                        <div key={v} className={getColor(v)}></div>
                      ))}
                    </div>
                    <span className="ml-2 cursor-pointer">More</span>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* --- Footer --- */}
          <footer className="border-t border-gray-800 px-6 lg:px-20 py-6 text-center bg-black">
            <div className="text-xs text-gray-500 space-y-2">
              <p className="text-gray-500">
                ©2025 · Developed by{" "}
                <a
                  href="#"
                  className="text-purple-500 hover:text-purple-400 transition-colors"
                >
                  Taha Tahir
                </a>{" "}
                · Source code available on{" "}
                <a
                  href="#"
                  className="text-purple-500 hover:text-purple-400 transition-colors"
                >
                  Github
                </a>
              </p>
            </div>
          </footer>

          <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
      </div>
    </div>
  );
}
