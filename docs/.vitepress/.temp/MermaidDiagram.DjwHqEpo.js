import { defineComponent, ref, computed, onMounted, onUnmounted, mergeProps, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "MermaidDiagram",
  __ssrInlineRender: true,
  props: {
    graph: {}
  },
  setup(__props) {
    const props = __props;
    const container = ref(null);
    const svg = ref("");
    const error = ref("");
    const graphSource = computed(() => decodeURIComponent(props.graph));
    let intersectionObserver;
    let themeObserver;
    let renderVersion = 0;
    let hasStarted = false;
    const renderDiagram = async () => {
      var _a, _b;
      const currentVersion = ++renderVersion;
      try {
        const { default: mermaid } = await import("mermaid");
        const dark = document.documentElement.classList.contains("dark");
        mermaid.initialize({
          securityLevel: "loose",
          startOnLoad: false,
          theme: dark ? "dark" : "base",
          themeVariables: dark ? void 0 : {
            primaryColor: "#eef6d1",
            primaryTextColor: "#12140f",
            primaryBorderColor: "#355e18",
            lineColor: "#62675e",
            secondaryColor: "#f5f7f0",
            tertiaryColor: "#ffffff"
          }
        });
        const id = `mermaid-${((_a = crypto.randomUUID) == null ? void 0 : _a.call(crypto)) ?? `${Date.now()}-${currentVersion}`}`;
        const result = await mermaid.render(id, graphSource.value);
        if (currentVersion !== renderVersion) return;
        svg.value = result.svg;
        error.value = "";
        await nextTick();
        (_b = result.bindFunctions) == null ? void 0 : _b.call(result, container.value ?? void 0);
      } catch (reason) {
        if (currentVersion !== renderVersion) return;
        error.value = reason instanceof Error ? reason.message : String(reason);
      }
    };
    const startRendering = () => {
      if (hasStarted) return;
      hasStarted = true;
      void renderDiagram();
      themeObserver = new MutationObserver(() => {
        void renderDiagram();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
      });
    };
    onMounted(() => {
      if (!("IntersectionObserver" in window)) {
        startRendering();
        return;
      }
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          intersectionObserver == null ? void 0 : intersectionObserver.disconnect();
          startRendering();
        },
        { rootMargin: "400px 0px" }
      );
      if (container.value) intersectionObserver.observe(container.value);
    });
    onUnmounted(() => {
      renderVersion += 1;
      intersectionObserver == null ? void 0 : intersectionObserver.disconnect();
      themeObserver == null ? void 0 : themeObserver.disconnect();
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<figure${ssrRenderAttrs(mergeProps({
        ref_key: "container",
        ref: container,
        class: "wb-mermaid",
        "aria-label": "流程图"
      }, _attrs))} data-v-dbf03737>`);
      if (svg.value) {
        _push(`<div class="wb-mermaid__svg" data-v-dbf03737>${svg.value ?? ""}</div>`);
      } else {
        _push(`<pre class="wb-mermaid__fallback" data-v-dbf03737><code data-v-dbf03737>${ssrInterpolate(graphSource.value)}</code></pre>`);
      }
      if (error.value) {
        _push(`<figcaption class="wb-mermaid__error" data-v-dbf03737>图表渲染失败：${ssrInterpolate(error.value)}</figcaption>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</figure>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add(".vitepress/theme/components/MermaidDiagram.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MermaidDiagram = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-dbf03737"]]);
export {
  MermaidDiagram as default
};
