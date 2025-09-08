import { connect } from "@permaweb/aoconnect";

let instance = connect({
    MODE: "legacy",
});

let { spawn, message, result, dryrun } = instance;

export { spawn, message, result, dryrun };
