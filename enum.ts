import { env } from "process"

enum Environment {
  Local,
  Development,
  Staging,
  Production,
}

function runTest(env: Environment): void {
  if (env === Environment.Local) {
    console.log("local", env)
  } else if (env === Environment.Development) {
    console.log("development", env)
  } else if (env === Environment.Staging) {
    console.log("staging", env)
  } else {
    console.log("not found", env)
  }
}

runTest(Environment.Local)
runTest(Environment.Production)
