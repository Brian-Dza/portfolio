---
title: "API REST - Demographic Normalization"
description: "Backend architecture and automated reporting for the Youth Institute of the Municipality of Solidaridad."
techStack: ["FastAPI", "Python", "SQLite", "ReportLab"]
date: 2026-07-30
repoUrl: "https://github.com/Brian-Dza/Reportes-FastApi"
---

## Description and Scope

Design and development of a REST API using **Python** and **FastAPI** to support the data collection and registration processes for the local government. The system replaces obsolete manual formats with an efficient digital solution.

### Persistence and Database
Implementation of a highly normalized relational database in **SQLite** to ensure referential integrity and avoid data duplication, structuring entities such as localities, academic levels, occupations, and citizens.

### Automated Reporting
Development of an internal module capable of processing stored demographic information and dynamically generating **PDF reports** ready for printing and institutional validation, significantly reducing administrative time.