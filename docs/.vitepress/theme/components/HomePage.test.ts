import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import HomePage from "./HomePage.vue";

describe("HomePage", () => {
  it("渲染品牌标题与核心区块，且不再包含访问统计条", () => {
    const wrapper = mount(HomePage);

    expect(wrapper.get("#wb-hero-title").text()).toBe("WorkBuddy 全链路教学");
    expect(wrapper.text()).toContain("四段路径，按你的目标进入");
    expect(wrapper.text()).toContain("你现在想让 AI 帮你做什么？");
    expect(wrapper.text()).toContain("一次成功，不该只发生一次。");
    expect(wrapper.find(".wb-traffic").exists()).toBe(false);
  });
});
