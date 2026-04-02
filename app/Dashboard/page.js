'use client'
import React from "react"
import gsap from "gsap";
import Nav from "../Components/Nav";
import Container from "../Components/Container";
import Entry from "../Components/Entry";
function Dashboard () {
  return <>
    <Entry/>
    <Nav/>
    <Container/>
  </>
}

export default Dashboard;