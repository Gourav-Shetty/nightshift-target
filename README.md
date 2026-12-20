# nightshift-target

A tiny library-fines service: the sample repository the [nightshift-crew](../nightshift-crew) agents fix overnight.

```powershell
npm install
npm test        # vitest
npm start       # http server on :3000, GET /fine?days=3&value=10
```

Connected to SonarQube Cloud as its own project. The `sonar-project.properties` keys are adjusted after the project is imported there.

Connected to SonarQube Cloud.
