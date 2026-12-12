import { IRequest } from "@/types/request.js";
import { NextFunction, Response } from "express";
import { UAParser } from "ua-parser-js";
import geoip from "geoip-lite";

const deviceInfo = (req: IRequest, res: Response, next: NextFunction) => {
    const ua = req.headers["user-agent"];
    const parser = new UAParser(ua);

    const result = parser.getResult();
    const location = geoip.lookup(req.ip ?? "");
    const country = new Intl.DisplayNames(["en"], { type: "region" }).of(location?.country ?? "US");

    const deviceInfo = {
        browser:
            `${result.browser.name ?? "Unknown"} ${result.browser.major ?? ""}`.trim(),
        os: `${result.os.name ?? ""} ${result.os.version ?? ""}`.trim(),
        device: result.device.model
            ? `${result.device.vendor ?? ""} ${result.device.model}`.trim()
            : result.device.type ? result.device.type: "PC",
        location: location?.city ? `${location.city}, ${country}` : "Unknown",
    };

    req.deviceInfo = deviceInfo;
    next();
};

export default deviceInfo;
