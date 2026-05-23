import Card from './components/Card'

const App = () => {
    const jobopen = [
      {
        company: "Amazon",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7RD-D6qOKEzNbsWfnBUjSfQv4GYF3jBJloA&s",
        post: "UI/UX Designer",
        level: "Senior Level",
        pay_per_hour_usd: "$120/hr",
        location: "Mumbai, India",
        post_date: "5 days ago",
        job_type: "Part Time",
      },
      {
        company: "Google",
        logo: "data:image/jpeg;base64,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",
        post: "Frontend Developer",
        level: "Mid Level",
        pay_per_hour_usd: "$140/hr",
        location: "Bangalore, India",
        post_date: "2 days ago",
        job_type: "Full Time",
      },
      {
        company: "Microsoft",
        logo: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAlAMBEQACEQEDEQH/xAAcAAABBAMBAAAAAAAAAAAAAAAAAwQFBgECBwj/xABAEAABAwIEAggDBQcCBwEAAAABAAIDBBEFBhIhMWEHExRBUXGBoSKRwSMyQrGyM0NSYpLR4VNyJCVjgqLC4hX/xAAbAQEAAgMBAQAAAAAAAAAAAAAAAgMBBAUGB//EADMRAAIBAwMDAQQKAgMAAAAAAAABAgMEERIhMQVBURMigZHRBhQjMkJSYXGh8LHBFTPx/9oADAMBAAIRAxEAPwDuKAEAIAQAgBAYuEAzrcWw+gv22upqe3+rK1v5rKTYyRMmesqxnS7MGHA+HXtKl6U/BjKFafOOW6k2gx3DpD4Cob/dHTmuUMomIamGdgfDIyRh4OYQ4eygZFNQQGyAEAIAQAgBACAEAIAQAgG1fXU2H0r6qtniggjF3ySuDWtHmiTfAOY470vtlqDRZRwyTEJzsJ5WuazzDeJHnpWxGh3k8ENfggpaTOuYiXY7mB9FC7cU1LtpHky3uSp5pw4Rjdm1J0eZeh+KoNRUvPFz5NNz/wBtk9WXYYJFmTssMFv/AMtjubpZCf1KPqS8jCE5slZYlB/5eY+bJ3j6rKqSQwiNdkGmpJDPgWK1mHz92l1x6kWPuVn1PKyMC8OZM+5Xdqq+qxyhb32+MDzA1D1DljRTnxszOWi7ZS6S8EzA5lOZDRVrtuz1G2o+DXcHfnyVU6MomVJMuzJA5VEhRACAEAIAQAgBABNkBV8751w3KNGH1J66slH2FIx1nP5nwbzU4U3N7GG8HF6uXGs9VorswVToqFrtUNNHs1o/lH/sd1trTTWIle7LLh7KTDYOpoYWws77cXcyeJVTbfJIc9u5rADt3NAHbuaAO3c0Adu5oAFdY8UBA47geHYuHSFjYak/vWNHxf7hwP5qyM2jDWRXK2fsVynVswzMrpKug4R1H3nxjxB/E3kdx7LE6UZ7xCk1ydsw3EaavpYqmlmjlhkaHMkYbhwK1Wmnhlg+BusAygBACAEAICsZ9zfS5RwY1MgEtXKSymp7/fd4n+UcSVOnTc3gw3g4FB2nHMSlxnHZTPNK7UNXf4ADuaO4LcbUVpRXu3lk92zmqjIdt5pgGO2jxTADth5rGUS0y8B23ms4I5Dto8UwA7ZzTAM9s5pgB2zmmAN63qK6nMNQ27TwPeD4hZTxwOTXJea6vJmKdkq3ulwqZ13D/Tuf2jfqO/zUpwVRZXITxyegsPrYqqGOWF7XxvaHNe03DgRsQtJ7Fg9BugMoAQAgG9dWQUFJPV1cgjggYZJHng1oFyUSzsDzFmbHqjN+Y5sRq9TacHTBC793EDs3zPE8/RdCMVCOEUt5ZkVNgANgO4KGCRg1R8UwBxR3qA9xJs0gDnxXPv7t26Sjyzr9JsI3cpOo3pXjuPo4bjYLg1burP70j1VGxtqK9iCFm0gO5butV1Xzk2cI2dRBw3B+d1dSvqtJ5izVr2VvXWKkV+/cjcQhfRBj9Q0OdpF+N7XXobC++tJprDXwPJ9T6d9TknF5i/j/AODLtW3FdHByzPauaYAdq5pgB2rmmAIVmmqh0Otq/Ce8FZi8GGXnoezW+GU5frZDYXfSFx4W4s+o9VXXhn20Si+x2ynkD2BapMXQAgBAcn6eMwupsOpcBp32krD1tRY8I2nYerv0lbFvHL1EJvscahf1bLDv3K2WiBv1/NYwZMGdYwCzYLARQQ6vvPu8+vD2AXleqVdVw0u2x7XolH07RSfMt/77iagpi6y5Mp4Oq5YJCGhuNwtd1TXnXwL9g22Cj6pD6wVirjbiOdqHCh8UUFnyg8P4newA9V6ax+w6dOt3lx/fieX61X9Suo+ETGOZap6975mjqZ3G5cwWv5haVp1etQ9mW6OLqaKlV5cxGBx0mORvcRcLuUur281vsZ1oZnDK5v32tb6/4V//ACFDGzGtC1Nhrnva2R+5Ntlr1OpfkiRc/AyxCWFldOymuImv0tF78Nvzuuhb65UoufJYuBoyplpK2GtpXaJ4XiRjr8HDdbCWVhmGemMpYxFi2E0lbEfhnjD7Hi023Hobhc+UdLaLU8osrTcLBkygMO4IDy90jYqcZztilRq1RRS9ni5Nj+H9Wo+q6FKOmCRTLkrw3VmCJmylgG0cTppWRM+89waPVV1JKnFzfCLKUHUmoLl7HQqWBosxgs1oDR5BfP61Ryk5Pk+jwiqcFFcInaOmFhstCpM061Ul4aUbbLVlM586otLAyKJ8j9msaXE+ACxBuUlFdytVW2kUHo1hOK47jOOSfEHOLIz4ajf9IavbdU+xt6dsu3P+Pmebr1PUqSn5Zep4OOy87KJQRVZTix2UYvDIMgK2G19lvUpmCImeKVk1QRtEwuHn3Lfow9Saj5CKbZx3cbnvK9YorhFuTJ4LOAdZ6FMVLqGqw97t6eXrGDwa/wD+gfmtS4jumWQex2WndqYFrExZANcTqRR4fU1TvuwxOkPoLouQeQ4nPk+0kJc9/wATie8ncrqpdihi7WqaRg20qWDBJZcpTPijXWJELS/bx4D81yOs1lTtWvzbHX6JR9S7Uvy7/wCi3DE6ChNquqiY4fhB1H5BeRhZ3Ff/AK4No9Xc3lCltOaQtFnjBYTbVO63eIjZSl0C9ks4XxOPO/tZPGv+H8ix4NmvBMReGRVbWvP4X7Ll3XSry3WZw2K8Kqs0pKX7c/B7h0hVzaDKdU5rvjqAIWFp/i429LqzoNu69/FNfd3+Bq1JuFOUn2WPjsJ9GuF9hylTvc066pxnPkeHsAu91Op6lzL9Nvgccn54+Oy5kkRaIurj4rXmiLK/Xx2urqUiBT8zSdXTtgHGV1z5Bel6RS1Tc/BKJXAzZej0kgLVhoFu6J6k02anR32mp3DzIII+q1bhewThyehaB+qMeS0i0eoCBz1I6LJ+NPbxFFL+kqcFmSMPg8uRN2suqkUC7WqxIwZIWcGCSwjCqmsa58c74YnnQ4tO7rKmdKE8alnBlV5Us6W1ktOFZRwppBniM579ZNvkoyNf1Wy0UeU8AlYGyYTSuHNi15SaLItjfFeizCauMvwmWWgqOLQXGRhPkdx6FQ9VrlZLYtlBzHS4zhksWCY9K4wxvErCHawWnbUD89uKro2lCnOVejHEmsGzVuq1aKhN5x37+99zsGXcSwzEMLgbhU7Xshjaws4ObYd4XlqsJwliosMpXA6nGy1pAi6obFa8yBAYg3jYX8kpNIgznmYn9dij2ggtjAaLeW6930ilpt0/JlcEfoXWwDRzVhoyTeQCWZvobcDrB/oK1LhfZslDk9G4U68YXOLyTQEPm6A1OWMVgAuZKSUD+kqUPvIw+Dy3CLgHxC7KRrCwarMGAeLBQkzJccNjFNTwwW3YwavM7n3WOxRPksdA/gqplcSxUEg2WtNF0Scgfey12XRZzeipKfOHSXiD66IT0FKxzdJJsdPwgfPUfRUdQuJUKMVB4bf8Ld/6LqMU22+xtjXRpXUFQazK1cRY3bDI/S9vk/v9fmtVdSpVFouo+9fLlE5UHn2SPGLZ9w5oirMMkqLbXkgDj/Uw7quVv02pvGol7/mQ9Kp4NH4vnSs+GHBurPj1Nj/5GyplbdKp71Ky+PyMq3qy4QhUZczHWxOlxetZBGNywm/zAsPdKHUemU6ihbQc3/fJsLp9RRcptJfEqTI9r+K9lFYOfkyWKwwJPasME3kCHXmyld/A17j/AEkfVal0sU2WQ5PQuED7Nq5ZeSg4IBOoYJInscLtcLEHwKZwDynU0LsOraihkB1U0rojfv0m1/Zd2D1JM1WDWqTMDihgE1bCx33NWp3kNyq2CwU82p5ceLjdTa2KpImqKaxG6pkil7MnqOoAA3VEolkWPq7FRQ4XVVV/2UTnAc7be6q07lqZF9ENE6HB6rEJd5KuYgE97W/51LznV7hO40/lX8vd/wAYOlQjin+5fHOXGnWLkhFxC51aqWLI2neGiy5snqZsU02U3O1b1OFyhv3n7D12+t/Rek+jdt6t2pPhGL+eijjyc3bFtwX0tHnTV7FYBtI210Ba+i+kMmL1NTbaKIMHm4/491o3svZSLqfJ3TDG6YwuaXEggNXi7UBwPpZwg4dm19W1pEWIMEo8NYAa4fpPqutZz1U8eDXqLDKmxl1ssrHtDH1cNRN3loib5nc+w91FL2g2OYi6MAyfB/uICk2R5H9PXQtNjK0eqg0VuOSZo61jgNDw7yKrcCvdDbNta52ENpmXLp5ALchv+dlTJY3L6W7OiZfoxhmCUNF3wwtDubuJ918xvLz1a85+Wd2MNMUh+XrSncEtIlJKGha0puTLYwyRtTPzWYQN2nTKBnSoMtRDTjgLl30+vyX0H6MW+mjKo+/9+Rx+q1M1FDwV4Rr1qORkTkYpgaTtshk6d0a4YabC2SOH2lQ7rT5cB7Bci7nqqY8GzTWEdRpGaWBaxMcoAKApvSTl445gLxC0Gqpj10PiSOLfUe9lfbVfTqb8PYhOOUcNibsuyzWHkbpWw9U15azVqsNvdQwYMspgdyL37yotDIu2kHgq9JHUKspXMIdGXMd4t2TLRFyJDDohV4th4rXtEcL9TidgbG/vYBc/qlVwtKkop5xjb9TYtEpVYxOlisDtwRuvk0otybZ6RUTR9XzWFAnGiNJqrjurYwNiFIYTT371fCGXg2VFRjllGxNxqcQlkJuB8I9OPvdfUem0VStoRPE3NRzqtjcx2HBdRFGRCRuxWTIYXhrsUxKOmsdB3kI7m9/9lXWqenDUTgtTwdswGjEbGANsGiw24LiG0WaJuloCA3QAgE5WamoDjXSJlc4ZiDsTpI/+EqH3kaB+zefofz8wunaV9S0PlGvUhh5RV4mXW4UtjyKJYZBseRw8lWVtjhtPdQZFyNjR37vZQZjULU9RW0QAifrYPwv3C4t50O0ucyxpflfI6Nv1StS2byv1HYxt1vtaV1/5H2/NcWf0WqL7lRe9fI6cOuw/FERlxokfBSvv/O7b2UofRep+OovcmTl16OPZiMZ8RrZdmlsI/wCmLH5rr23QLSi8yzJ/r8kaFfq9xV2WyGHU2uTxK9BFHN1ZNHssrEZTGcrS46WDU4mwA71JtJZZNF9yfgJo4tUjft5LF58OS5FxW9WW3CNuENKOi0EHVxt2WuTHyAEAIAKAY4lRQ1lNJDPGHxvaWua4XBCym08oNZOQ5lyxNgdQ6SFr5KJx+F53LOR/uurQuFUWHyalSm479iNg3CuZQx9E1QZWx9FGDbZQZWx02IW4KJgw6AHuWBkSdSjwQzkSfSi3BBkbSQAdymiSY3kZYKxEkNJRc6WglxNgBxKkscssRYst5ec2RtRUC8n4Wng3/K59xca/ZjwblOnp3fJ0LC6FsbRcLTLiZY0NACA2QAgBACAwRdAMq2jZURuY9jXNcLEEXBCynjcHP8byc+CV02GbtO5hJ/I/RbtK77TNWpQ7xIBjXxSFkrHMeOLXCxC2sprKNOSa2ZIU9jZQZWx6wKJgU0oDVzUAjINkMDGeymiSGzKaapdphYSL8e4JOrGC3ZfTpynwWDBsAEbw97db/Hw8loVa8qm3Y3qdJQLFgNJXisqm1lMyOnY77Bw4uHPdUFpZmMDQgN0AIAQAgBACAwRdAIzQNeNwgIfEsEp6tpEkQfzPEeRUozlF5TIyjGS3RXKnLTo3EwPc0eDhdbEbl/iRrTtE+GNDh9bD3ahyKmq8Ga8rSquDXq6wfuz7KXqU/JD6vX8f4MGKrd+CyetT8mVb1n2MigqZdnbBRdzFcFkbOb5Y6psB1Ea7uKplcTl+hswtoR53J2jwdrNN22VLeTYSwTVNRsjHAfJYA8a0AWCA2QAgBACAEAIAQAgBAaloKATdA1w3CAbvoY3dyARdhkZ7kBqMMj8PZAKsw+Nv4UA4jpWt4AIBZsYbwCA3QAgBACAEAIAQAgBACAEAIAQAgMWQBYIDNkAIAQAgBACAEAIAQH//2Q==",
        post: "React Developer",
        level: "Junior Level",
        pay_per_hour_usd: "$110/hr",
        location: "Hyderabad, India",
        post_date: "1 week ago",
        job_type: "Full Time",
      },
      {
        company: "Netflix",
        logo: "data:image/png;base64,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",
        post: "Backend Engineer",
        level: "Senior Level",
        pay_per_hour_usd: "$150/hr",
        location: "Remote",
        post_date: "3 days ago",
        job_type: "Part Time",
      },
      {
        company: "Adobe",
        logo: "https://logo.clearbit.com/adobe.com",
        post: "Graphic Designer",
        level: "Entry Level",
        pay_per_hour_usd: "$95/hr",
        location: "Pune, India",
        post_date: "6 days ago",
        job_type: "Full Time",
      },
      {
        company: "Meta",
        logo: "https://logo.clearbit.com/meta.com",
        post: "Software Engineer",
        level: "Senior Level",
        pay_per_hour_usd: "$160/hr",
        location: "Delhi, India",
        post_date: "4 days ago",
        job_type: "Full Time",
      },
      {
        company: "Spotify",
        logo: "https://logo.clearbit.com/spotify.com",
        post: "Mobile App Developer",
        level: "Mid Level",
        pay_per_hour_usd: "$105/hr",
        location: "Remote",
        post_date: "1 day ago",
        job_type: "Part Time",
      },
      {
        company: "Tesla",
        logo: "https://logo.clearbit.com/tesla.com",
        post: "Data Analyst",
        level: "Junior Level",
        pay_per_hour_usd: "$130/hr",
        location: "Chennai, India",
        post_date: "2 weeks ago",
        job_type: "Full Time",
      },
      {
        company: "IBM",
        logo: "https://logo.clearbit.com/ibm.com",
        post: "Cloud Engineer",
        level: "Mid Level",
        pay_per_hour_usd: "$115/hr",
        location: "Kolkata, India",
        post_date: "3 days ago",
        job_type: "Part Time",
      },
      {
        company: "Intel",
        logo: "https://logo.clearbit.com/intel.com",
        post: "AI Engineer",
        level: "Expert Level",
        pay_per_hour_usd: "$170/hr",
        location: "Noida, India",
        post_date: "Today",
        job_type: "Full Time",
      },
    ];
  
  return (
     <div className='parent'>
      {jobopen.map(function(elem){
        return (
          <Card
            companyName={elem.company}
            postName={elem.post}
            pay={elem.pay_per_hour_usd}
            locationName={elem.location}
            type={elem.job_type}
            logoname={elem.logo}
            postday={elem.post_date}
            level_type={elem.level}
          />
        );
      })}
     </div>
  )
}

export default App;
