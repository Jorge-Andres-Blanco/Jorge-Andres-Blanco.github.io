# Cyclistic Bike-Share Analysis - Nov (2023)

I analyzed how casual riders and annual members use Chicago’s bike-share system. The goal was to identify when and where Cyclistic, a fictional bike-share company, could promote annual memberships to casual riders. I completed this project as part of the Google Data Analytics Certificate.

[Report (PDF)](https://github.com/Jorge-Andres-Blanco/Jorge-Andres-Blanco.github.io/blob/main/case_study_1/Case_study_1_report.pdf) · [R notebook](https://jorge-andres-blanco.github.io/case_study_1/compiled_r_notebook.html) · [R Markdown source](https://github.com/Jorge-Andres-Blanco/Jorge-Andres-Blanco.github.io/blob/main/case_study_1/notebook_r_markdown.Rmd) · [Tableau dashboard](https://public.tableau.com/app/profile/jorge.blanco.v.squez/viz/cyclist_distribution_google_certificate/Dashboard1)

## Data and analysis

I combined 12 monthly CSVs containing 5.7 million trips from August 2022 through July 2023. In R, I removed records with missing or zero coordinates, calculated ride duration, and kept trips longer than one minute. I compared ride duration, timing, and starting locations by membership type, then exported trip data to Tableau to map where rides started. [Divvy trip data](https://divvy-tripdata.s3.amazonaws.com/index.html)

## Main findings

- Casual rides lasted a median of **12.2 minutes**, compared with **8.8 minutes** for members.
- Member rides peaked during weekday rush hours. Casual rides were more common on weekends, especially Saturdays, and August had nearly 10 times as many casual trips as January.
- **Streeter Dr & Grand Ave** had the most casual trip starts (48,800). **Buckingham Fountain** had the highest casual-to-member ratio (about 4 to 1) among stations with at least 1,000 trips.

I recommended testing membership offers on weekends from noon to 7 p.m., June through September, at stations with high casual ridership, such as Streeter Dr & Grand Ave and DuSable Lake Shore Dr & Monroe St.

## Skills demonstrated

- **R and ETL** — Importing, combining, transforming, and exporting monthly trip data.
- **Data cleaning and analysis** — Checking coordinates, calculating ride duration, and comparing ride patterns by membership type.
- **Tableau** — Mapping trip starts in an interactive dashboard with filters for month and day of the week.

## Limitations

The data lacks rider IDs, which makes it impossible to identify repeat riders or track membership conversions. About a quarter of records had missing station names. The notebook uses the end longitude twice in its displacement calculation, so the report’s displacement results need to be recalculated.
