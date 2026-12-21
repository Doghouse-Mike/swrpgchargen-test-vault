"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => SwrpgPlugin,
  download: () => download
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

// src/ui.ts
function destructive(b) {
  return b.setDestructive();
}

// node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/yaml/browser/dist/visit.js
var BREAK = /* @__PURE__ */ Symbol("break visit");
var SKIP = /* @__PURE__ */ Symbol("skip children");
var REMOVE = /* @__PURE__ */ Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return void 0;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
var Directives = class _Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, _Directives.defaultTags, tags);
  }
  clone() {
    const copy = new _Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const res = new _Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: _Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, _Directives.defaultTags);
        break;
    }
    return res;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, _Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name}`, true);
        return false;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle} ${prefix}`);
    }
    return lines.join("\n");
  }
};
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root) {
  const anchors = /* @__PURE__ */ new Set();
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1; true; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = /* @__PURE__ */ new Map();
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length; i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === void 0)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === void 0)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value, arg, ctx) {
  if (Array.isArray(value))
    return value.map((v, i) => toJS(v, String(i), ctx));
  if (value && typeof value.toJSON === "function") {
    if (!ctx || !hasAnchor(value))
      return value.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: void 0 };
    ctx.anchors.set(value, data);
    ctx.onCreate = (res2) => {
      data.res = res2;
      delete ctx.onCreate;
    };
    const res = value.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value === "bigint" && !ctx?.keep)
    return Number(value);
  return value;
}

// node_modules/yaml/browser/dist/nodes/Node.js
var NodeBase = class {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  /** Create a copy of this node.  */
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** A plain JavaScript representation of this node. */
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
};

// node_modules/yaml/browser/dist/nodes/Alias.js
var Alias = class extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(doc, ctx) {
    if (ctx?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = void 0;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
    }
    if (found && ctx) {
      const { anchors, doc: doc2, maxAliasCount } = ctx;
      let data = anchors.get(found);
      if (!data) {
        toJS(found, null, ctx);
        data = anchors.get(found);
      }
      if (data?.res === void 0) {
        const msg = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(msg);
      }
      if (maxAliasCount >= 0) {
        data.count += 1;
        if (data.aliasCount === 0)
          data.aliasCount = getAliasCount(doc2, found, anchors);
        if (data.count * data.aliasCount > maxAliasCount) {
          const msg = "Excessive alias count indicates a resource exhaustion attack";
          throw new ReferenceError(msg);
        }
      }
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const source = this.resolve(ctx.doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    return ctx.anchors.get(source).res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
};
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
var Scalar = class extends NodeBase {
  constructor(value) {
    super(SCALAR);
    this.value = value;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
};
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
  if (isDocument(value))
    value = value.contents;
  if (isNode(value))
    return value;
  if (isPair(value)) {
    const map2 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map2.items.push(value);
    return map2;
  }
  if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
    value = value.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema4, sourceObjects } = ctx;
  let ref = void 0;
  if (aliasDuplicateObjects && value && typeof value === "object") {
    ref = sourceObjects.get(value);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value, tagName, schema4.tags);
  if (!tagObj) {
    if (value && typeof value.toJSON === "function") {
      value = value.toJSON();
    }
    if (!value || typeof value !== "object") {
      const node2 = new Scalar(value);
      if (ref)
        ref.node = node2;
      return node2;
    }
    tagObj = value instanceof Map ? schema4[MAP] : Symbol.iterator in Object(value) ? schema4[SEQ] : schema4[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema4, path, value) {
  let v = value;
  for (let i = path.length - 1; i >= 0; --i) {
    const k = path[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = /* @__PURE__ */ new Map([[k, v]]);
    }
  }
  return createNode(v, void 0, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: schema4,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
var Collection = class extends NodeBase {
  constructor(type, schema4) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema4,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(schema4) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema4)
      copy.schema = schema4;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema4) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(path, value) {
    if (isEmptyPath(path))
      this.add(value);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str2) => str2.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str2, indent, comment) => str2.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str2.endsWith(" ") ? "" : " ") + comment;

// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text.length <= endStep)
    return text;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = void 0;
  let prev = void 0;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch; ch = text[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === "\n") {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text, i, indent.length);
      end = i + indent.length + endStep;
      split = void 0;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
        const next = text[i + 1];
        if (next && next !== " " && next !== "\n" && next !== "	")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = void 0;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "	") {
            prev = ch;
            ch = text[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = void 0;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text;
  if (onFold)
    onFold();
  let res = text.slice(0, folds[0]);
  for (let i2 = 0; i2 < folds.length; ++i2) {
    const fold = folds[i2];
    const end2 = folds[i2 + 1] || text.length;
    if (fold === 0)
      res = `
${indent}${text.slice(0, end2)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text[fold]}\\`;
      res += `
${indent}${text.slice(fold + 1, end2)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text[start];
  while (ch === " " || ch === "	") {
    if (i < start + indent) {
      ch = text[++i];
    } else {
      do {
        ch = text[++i];
      } while (ch && ch !== "\n");
      end = i;
      start = i + 1;
      ch = text[start];
    }
  }
  return end;
}

// node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock2) => ({
  indentAtStart: isBlock2 ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str2) => /^(%|---|\.\.\.)/m.test(str2);
function lineLengthOverLimit(str2, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str2.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start = 0; i < strLen; ++i) {
    if (str2[i] === "\n") {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value, ctx) {
  const json = JSON.stringify(value);
  if (ctx.options.doubleQuotedAsJSON)
    return json;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str2 = "";
  let start = 0;
  for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str2 += json.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str2 += json.slice(start, i);
            const code = json.substr(i + 2, 4);
            switch (code) {
              case "0000":
                str2 += "\\0";
                break;
              case "0007":
                str2 += "\\a";
                break;
              case "000b":
                str2 += "\\v";
                break;
              case "001b":
                str2 += "\\e";
                break;
              case "0085":
                str2 += "\\N";
                break;
              case "00a0":
                str2 += "\\_";
                break;
              case "2028":
                str2 += "\\L";
                break;
              case "2029":
                str2 += "\\P";
                break;
              default:
                if (code.substr(0, 2) === "00")
                  str2 += "\\x" + code.substr(2);
                else
                  str2 += json.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str2 += json.slice(start, i) + "\n\n";
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str2 += "\n";
              i += 2;
            }
            str2 += indent;
            if (json[i + 2] === " ")
              str2 += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str2 = start ? str2 + json.slice(start) : json;
  return implicitKey ? str2 : foldFlowLines(str2, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value.includes('"');
    const hasSingle = value.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
  if (!value)
    return literal ? "|\n" : ">\n";
  let chomp;
  let endStart;
  for (endStart = value.length; endStart > 0; --endStart) {
    const ch = value[endStart - 1];
    if (ch !== "\n" && ch !== "	" && ch !== " ")
      break;
  }
  let end = value.substring(endStart);
  const endNlPos = end.indexOf("\n");
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value = value.slice(0, -end.length);
    if (end[end.length - 1] === "\n")
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0; startEnd < value.length; ++startEnd) {
    const ch = value[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === "\n")
      startNlPos = startEnd;
    else
      break;
  }
  let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value = value.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
  if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
    return quotedString(value, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
    return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes("\n")) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value)) {
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str2 = value.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str2);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str2 : foldFlowLines(str2, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trailingComma: false,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = void 0;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = void 0;
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str2 = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str2;
  return isScalar(node) || str2[0] === "{" || str2[0] === "[" ? `${props} ${str2}` : `${props}
${ctx.indent}${str2}`;
}

// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str2 = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str2.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str2 === "" ? "?" : explicitKey ? `? ${str2}` : str2;
    }
  } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
    str2 = `? ${str2}`;
    if (keyComment && !keyCommentDone) {
      str2 += lineComment(str2, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str2;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str2 += lineComment(str2, ctx.indent, commentString(keyComment));
    str2 = `? ${str2}
${indent}:`;
  } else {
    str2 = `${str2}:`;
    if (keyComment)
      str2 += lineComment(str2, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value)) {
    vsb = !!value.spaceBefore;
    vcb = value.commentBefore;
    valueComment = value.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value && typeof value === "object")
      value = doc.createNode(value);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value))
    ctx.indentAtStart = str2.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? "\n" : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === "\n" && valueComment)
        ws = "\n\n";
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf("\n");
    const hasNewline = nl0 !== -1;
    const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === "\n") {
    ws = "";
  }
  str2 += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str2 += lineComment(str2, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str2;
}

// node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (isSeq(source))
    for (const it of source.items)
      mergeValue(ctx, map2, it);
  else if (Array.isArray(source))
    for (const it of source)
      mergeValue(ctx, map2, it);
  else
    mergeValue(ctx, map2, source);
}
function mergeValue(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value2] of srcMap) {
    if (map2 instanceof Map) {
      if (!map2.has(key))
        map2.set(key, value2);
    } else if (map2 instanceof Set) {
      map2.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
      Object.defineProperty(map2, key, {
        value: value2,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map2;
}
function resolveAliasValue(ctx, value) {
  return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}

// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map2, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map2, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map2, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map2 instanceof Map) {
      map2.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map2 instanceof Set) {
      map2.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map2)
        Object.defineProperty(map2, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map2[stringKey] = jsValue;
    }
  }
  return map2;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = /* @__PURE__ */ new Set();
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
  const k = createNode(key, void 0, ctx);
  const v = createNode(value, void 0, ctx);
  return new Pair(k, v);
}
var Pair = class _Pair {
  constructor(key, value = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value;
  }
  clone(schema4) {
    let { key, value } = this;
    if (isNode(key))
      key = key.clone(schema4);
    if (isNode(value))
      value = value.clone(schema4);
    return new _Pair(key, value);
  }
  toJSON(_, ctx) {
    const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify4 = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify4(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment2 = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
      if (item.comment)
        comment2 = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str3 = stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
    if (comment2)
      str3 += lineComment(str3, itemIndent, commentString(comment2));
    if (chompKeep && comment2)
      chompKeep = false;
    lines.push(blockItemPrefix + str3);
  }
  let str2;
  if (lines.length === 0) {
    str2 = flowChars.start + flowChars.end;
  } else {
    str2 = lines[0];
    for (let i = 1; i < lines.length; ++i) {
      const line = lines[i];
      str2 += line ? `
${indent}${line}` : "\n";
    }
  }
  if (comment) {
    str2 += "\n" + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str2;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str2 = stringify(item, itemCtx, () => comment = null);
    reqNewline || (reqNewline = lines.length > linesAtValue || str2.includes("\n"));
    if (i < items.length - 1) {
      str2 += ",";
    } else if (ctx.options.trailingComma) {
      if (ctx.options.lineWidth > 0) {
        reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str2.length + 2) > ctx.options.lineWidth);
      }
      if (reqNewline) {
        str2 += ",";
      }
    }
    if (comment)
      str2 += lineComment(str2, itemIndent, commentString(comment));
    lines.push(str2);
    linesAtValue = lines.length;
  }
  const { start, end } = flowChars;
  if (lines.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str2 = start;
      for (const line of lines)
        str2 += line ? `
${indentStep}${indent}${line}` : "\n";
      return `${str2}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
    lines.push(ic.trimStart());
  }
}

// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return void 0;
}
var YAMLMap = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema4) {
    super(MAP, schema4);
    this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(schema4, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map2 = new this(schema4);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== void 0 || keepUndefined)
        map2.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema4.sortMapEntries === "function") {
      map2.items.sort(schema4.sortMapEntries);
    }
    return map2;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? void 0;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value) {
    this.add(new Pair(key, value), true);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(_, ctx, Type) {
    const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const item of this.items)
      addPairToJSMap(ctx, map2, item);
    return map2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
};

// node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map2, onError) {
    if (!isMap(map2))
      onError("Expected a mapping for this tag");
    return map2;
  },
  createNode: (schema4, obj, ctx) => YAMLMap.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
var YAMLSeq = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema4) {
    super(SEQ, schema4);
    this.items = [];
  }
  add(value) {
    this.items.push(value);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return void 0;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(key, value) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value))
      prev.value = value;
    else
      this.items[idx] = value;
  }
  toJSON(_, ctx) {
    const seq2 = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq2);
    let i = 0;
    for (const item of this.items)
      seq2.push(toJS(item, String(i++), ctx));
    return seq2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema4, obj, ctx) {
    const { replacer } = ctx;
    const seq2 = new this(schema4);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq2.items.push(createNode(it, void 0, ctx));
      }
    }
    return seq2;
  }
};
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq2, onError) {
    if (!isSeq(seq2))
      onError("Expected a sequence for this tag");
    return seq2;
  },
  createNode: (schema4, obj, ctx) => YAMLSeq.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/schema/common/string.js
var string = {
  identify: (value) => typeof value === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str2) => str2,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value) => value == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value) => typeof value === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str2) => new Scalar(str2[0] === "t" || str2[0] === "T"),
  stringify({ source, value }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value === sv)
        return source;
    }
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value }) {
  if (typeof value === "bigint")
    return String(value);
  const num2 = typeof value === "number" ? value : Number(value);
  if (!isFinite(num2))
    return isNaN(num2) ? ".nan" : num2 < 0 ? "-.inf" : ".inf";
  let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
  if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str2) => str2.slice(-3).toLowerCase() === "nan" ? NaN : str2[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str2) => parseFloat(str2),
  stringify(node) {
    const num2 = Number(node.value);
    return isFinite(num2) ? num2.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str2) {
    const node = new Scalar(parseFloat(str2));
    const dot = str2.indexOf(".");
    if (dot !== -1 && str2[str2.length - 1] === "0")
      node.minFractionDigits = str2.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str2, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str2) : parseInt(str2.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value } = node;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str2, _onError, opt) => intResolve(str2, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str2, _onError, opt) => intResolve(str2, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str2, _onError, opt) => intResolve(str2, 2, 16, opt),
  stringify: (node) => intStringify(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value) {
  return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON = ({ value }) => JSON.stringify(value);
var jsonScalars = [
  {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str2) => str2,
    stringify: stringifyJSON
  },
  {
    identify: (value) => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str2) => str2 === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str2, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str2) : parseInt(str2, 10),
    stringify: ({ value }) => intIdentify2(value) ? value.toString() : JSON.stringify(value)
  },
  {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str2) => parseFloat(str2),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str2, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str2)}`);
    return str2;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
var binary = {
  identify: (value) => value instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: false,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(src, onError) {
    if (typeof atob === "function") {
      const str2 = atob(src.replace(/[\n\r]/g, ""));
      const buffer = new Uint8Array(str2.length);
      for (let i = 0; i < str2.length; ++i)
        buffer[i] = str2.charCodeAt(i);
      return buffer;
    } else {
      onError("This environment does not support reading binary tags; either Buffer or atob is required");
      return src;
    }
  },
  stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
    if (!value)
      return "";
    const buf = value;
    let str2;
    if (typeof btoa === "function") {
      let s = "";
      for (let i = 0; i < buf.length; ++i)
        s += String.fromCharCode(buf[i]);
      str2 = btoa(s);
    } else {
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    }
    type ?? (type = Scalar.BLOCK_LITERAL);
    if (type !== Scalar.QUOTE_DOUBLE) {
      const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
      const n = Math.ceil(str2.length / lineWidth);
      const lines = new Array(n);
      for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
        lines[i] = str2.substr(o, lineWidth);
      }
      str2 = lines.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
    }
    return stringifyString({ comment, type, value: str2 }, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq2, onError) {
  if (isSeq(seq2)) {
    for (let i = 0; i < seq2.items.length; ++i) {
      let item = seq2.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
      }
      seq2.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq2;
}
function createPairs(schema4, iterable, ctx) {
  const { replacer } = ctx;
  const pairs2 = new YAMLSeq(schema4);
  pairs2.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys2 = Object.keys(it);
        if (keys2.length === 1) {
          key = keys2[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys2.length} keys`);
        }
      } else {
        key = it;
      }
      pairs2.items.push(createPair(key, value, ctx));
    }
  return pairs2;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
var YAMLOMap = class _YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = _YAMLOMap.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map2 = /* @__PURE__ */ new Map();
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const pair of this.items) {
      let key, value;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map2.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map2.set(key, value);
    }
    return map2;
  }
  static from(schema4, iterable, ctx) {
    const pairs2 = createPairs(schema4, iterable, ctx);
    const omap2 = new this();
    omap2.items = pairs2.items;
    return omap2;
  }
};
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value) => value instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq2, onError) {
    const pairs2 = resolvePairs(seq2, onError);
    const seenKeys = [];
    for (const { key } of pairs2.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap(), pairs2);
  },
  createNode: (schema4, iterable, ctx) => YAMLOMap.from(schema4, iterable, ctx)
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
  const boolObj = value ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value) => value === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value) => value === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str2) => str2.slice(-3).toLowerCase() === "nan" ? NaN : str2[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str2) => parseFloat(str2.replace(/_/g, "")),
  stringify(node) {
    const num2 = Number(node.value);
    return isFinite(num2) ? num2.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str2) {
    const node = new Scalar(parseFloat(str2.replace(/_/g, "")));
    const dot = str2.indexOf(".");
    if (dot !== -1) {
      const f = str2.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value) => typeof value === "bigint" || Number.isInteger(value);
function intResolve2(str2, offset, radix, { intAsBigInt }) {
  const sign = str2[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str2 = str2.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str2 = `0b${str2}`;
        break;
      case 8:
        str2 = `0o${str2}`;
        break;
      case 16:
        str2 = `0x${str2}`;
        break;
    }
    const n2 = BigInt(str2);
    return sign === "-" ? BigInt(-1) * n2 : n2;
  }
  const n = parseInt(str2, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node, radix, prefix) {
  const { value } = node;
  if (intIdentify3(value)) {
    const str2 = value.toString(radix);
    return value < 0 ? "-" + prefix + str2.substr(1) : prefix + str2;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str2, _onError, opt) => intResolve2(str2, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str2, _onError, opt) => intResolve2(str2, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str2, _onError, opt) => intResolve2(str2, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str2, _onError, opt) => intResolve2(str2, 2, 16, opt),
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet = class _YAMLSet extends YAMLMap {
  constructor(schema4) {
    super(schema4);
    this.tag = _YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
  }
  set(key, value) {
    if (typeof value !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
    const prev = findPair(this.items, key);
    if (prev && !value) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema4, iterable, ctx) {
    const { replacer } = ctx;
    const set2 = new this(schema4);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value of iterable) {
        if (typeof replacer === "function")
          value = replacer.call(iterable, value, value);
        set2.items.push(createPair(value, null, ctx));
      }
    return set2;
  }
};
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value) => value instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema4, iterable, ctx) => YAMLSet.from(schema4, iterable, ctx),
  resolve(map2, onError) {
    if (isMap(map2)) {
      if (map2.hasAllNullValues(true))
        return Object.assign(new YAMLSet(), map2);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map2;
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str2, asBigInt) {
  const sign = str2[0];
  const parts = sign === "-" || sign === "+" ? str2.substring(1) : str2;
  const num2 = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num2(60) + num2(p), num2(0));
  return sign === "-" ? num2(-1) * res : res;
}
function stringifySexagesimal(node) {
  let { value } = node;
  let num2 = (n) => n;
  if (typeof value === "bigint")
    num2 = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node);
  let sign = "";
  if (value < 0) {
    sign = "-";
    value *= num2(-1);
  }
  const _60 = num2(60);
  const parts = [value % _60];
  if (value < 60) {
    parts.unshift(0);
  } else {
    value = (value - parts[0]) / _60;
    parts.unshift(value % _60);
    if (value >= 60) {
      value = (value - parts[0]) / _60;
      parts.unshift(value);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value) => typeof value === "bigint" || Number.isInteger(value),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str2, _onError, { intAsBigInt }) => parseSexagesimal(str2, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str2) => parseSexagesimal(str2, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value) => value instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(str2) {
    const match = str2.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date -= 6e4 * d;
    }
    return new Date(date);
  },
  stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/yaml/browser/dist/schema/tags.js
var schemas = /* @__PURE__ */ new Map([
  ["core", schema],
  ["failsafe", [map, seq, string]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys2 = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys2} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags2, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys2 = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys2}`);
    }
    if (!tags2.includes(tagObj))
      tags2.push(tagObj);
    return tags2;
  }, []);
}

// node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
var Schema = class _Schema {
  constructor({ compat, customTags, merge: merge2, resolveKnownTags, schema: schema4, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema4 === "string" && schema4 || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge2);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines.length !== 1)
      lines.unshift("");
    const cs = commentString(doc.commentBefore);
    lines.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
      lines[lines.length - 1] = `--- ${body}`;
    } else
      lines.push(body);
  } else {
    lines.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes("\n")) {
        lines.push("...");
        lines.push(indentComment(cs, ""));
      } else {
        lines.push(`... ${cs}`);
      }
    } else {
      lines.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(indentComment(commentString(dc), ""));
    }
  }
  return lines.join("\n") + "\n";
}

// node_modules/yaml/browser/dist/doc/Document.js
var Document = class _Document {
  constructor(value, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const copy = Object.create(_Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** Adds a value to the document. */
  add(value) {
    if (assertCollection(this.contents))
      this.contents.add(value);
  }
  /** Adds a value to the document. */
  addIn(path, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
  }
  createNode(value, replacer, options) {
    let _replacer = void 0;
    if (typeof replacer === "function") {
      value = replacer.call({ "": value }, "", value);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      anchorPrefix || "a"
    );
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node = createNode(value, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(key, value, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value, null, options);
    return new Pair(k, v);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== void 0;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(key, value) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value);
    }
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value) {
    if (isEmptyPath(path)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value);
    }
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !json,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  /** A YAML representation of the document. */
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
};
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/yaml/browser/dist/errors.js
var YAMLError = class extends Error {
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
};
var YAMLParseError = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
};
var YAMLWarning = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
  }
};
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "\u2026" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "\u2026";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + "\u2026\n";
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
          tab = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      // else fallthrough
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start ?? end
  };
}

// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes("\n"))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value } = collItem;
    const keyProps = resolveProps(start, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map2.comment)
            map2.comment += "\n" + keyProps.comment;
          else
            map2.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode2(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map2.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : composeEmptyNode2(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value, onError);
      offset = valueNode.range[2];
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map2.range = [bm.offset, offset, commentEnd ?? offset];
  return map2;
}

// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start, value } of bs.items) {
    const props = resolveProps(start, {
      indicator: "seq-item-ind",
      next: value,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value) {
        if (value?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq2.comment = props.comment;
        continue;
      }
    }
    const node = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node.range[2];
    seq2.items.push(node);
  }
  seq2.range = [bs.offset, offset, commentEnd ?? offset];
  return seq2;
}

// node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, fc, onError, tag) {
  const isMap2 = fc.start.source === "{";
  const fcName = isMap2 ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0; i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start, key, sep, value } = collItem;
    const props = resolveProps(start, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += "\n" + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap2 && ctx.options.strict && containsNewline(key))
        onError(
          key,
          // checked by containsNewline()
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys of flow sequence pairs need to be on a single line"
        );
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop: for (const st of start) {
          switch (st.type) {
            case "comma":
            case "space":
              break;
            case "comment":
              prevItemComment = st.source.substring(1);
              break loop;
            default:
              break loop;
          }
        }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += "\n" + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap2 && !sep && !props.found) {
      const valueNode = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode2(ctx, keyStart, start, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap2 && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value) {
        if ("source" in value && value.source?.[0] === ":")
          onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode2(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap2) {
        const map2 = coll;
        if (mapIncludes(ctx, map2.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map2.items.push(pair);
      } else {
        const map2 = new YAMLMap(ctx.schema);
        map2.flow = true;
        map2.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map2.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map2);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap2 ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += "\n" + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN2, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN2, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN2, ctx, token, onError, tag) : resolveFlowCollection(CN2, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN2, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN2, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN2, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN2, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1; i >= 0; --i) {
    const content = lines[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
    let end2 = start + header.length;
    if (scalar.source)
      end2 += scalar.source.length;
    return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0; i < chompStart; ++i) {
    const [indent, content] = lines[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
  }
  for (let i = lines.length - 1; i >= chompStart; --i) {
    if (lines[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0; i < contentStart; ++i)
    value += lines[i][0].slice(trimIndent) + "\n";
  for (let i = contentStart; i < chompStart; ++i) {
    let [indent, content] = lines[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
    } else if (indent.length > trimIndent || content[0] === "	") {
      if (sep === " ")
        sep = "\n";
      else if (!prevMoreIndented && sep === "\n")
        sep = "\n\n";
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === "\n")
        value += "\n";
      else
        sep = "\n";
    } else {
      value += sep + content;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart; i < lines.length; ++i)
        value += "\n" + lines[i][0].slice(trimIndent);
      if (value[value.length - 1] !== "\n")
        value += "\n";
      break;
    default:
      value += "\n";
  }
  const end = start + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1; i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1; i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      // fallthrough
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines = [line0];
  for (let i = 1; i < split.length; i += 2)
    lines.push([split[i], split[i + 1]]);
  return lines;
}

// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value;
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value = doubleQuotedValue(source, _onError);
      break;
    /* istanbul ignore next should not happen */
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
  const line = /(.*?)\r?\n/sy;
  let match = line.exec(source);
  if (!match)
    return source;
  let trimEnd, trimBoth;
  try {
    trimEnd = new RegExp("(?<![ 	])[ 	]+$");
    trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    trimEnd = /[ \t]+$/;
    trimBoth = /^[ \t]+|[ \t]+$/g;
  }
  let res = match[1].replace(trimEnd, "");
  let sep = " ";
  let pos = line.lastIndex;
  while (match = line.exec(source)) {
    const lm = match[1].replace(trimBoth, "");
    if (lm === "") {
      if (sep === "\n")
        res += sep;
      else
        sep = "\n";
    } else {
      res += sep + lm;
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1; i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === "\n")
      continue;
    if (ch === "\n") {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === "\n") {
        next = source[i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === "\n") {
        next = source[++i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = next === "x" ? 2 : next === "u" ? 4 : 8;
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "	") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "	")
        next = source[++i + 1];
      if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== "\n")
      break;
    if (ch === "\n")
      fold += "\n";
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: "\n",
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "\x85",
  // Unicode next line
  _: "\xA0",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  try {
    return String.fromCodePoint(code);
  } catch {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
}

// node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value);
  }
  scalar.range = range;
  scalar.source = value;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema4, value, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema4[SCALAR];
  const matchWithTest = [];
  for (const tag of schema4.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value))
      return tag;
  const kt = schema4.knownTags[tagName];
  if (kt && !kt.collection) {
    schema4.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema4[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema: schema4 }, value, token, onError) {
  const tag = schema4.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema4[SCALAR];
  if (schema4.compat) {
    const compat = schema4.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema4[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1; i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        node = composeCollection(CN, ctx, token, props, onError);
        if (anchor)
          node.anchor = anchor.source.substring(1);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        onError(token, "RESOURCE_EXHAUSTION", message);
      }
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      isSrcToken = false;
    }
  }
  node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(void 0, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
    indicator: "doc-start",
    next: value ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
  return doc;
}

// node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0; i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}
var Composer = class {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      for (let i = 0; i < this.errors.length; ++i)
        doc.errors.push(this.errors[i]);
      for (let i = 0; i < this.warnings.length; ++i)
        doc.warnings.push(this.warnings[i]);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  /** Advance the composer by one CST token. */
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(void 0, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
};

// node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = /* @__PURE__ */ Symbol("break visit");
var SKIP2 = /* @__PURE__ */ Symbol("skip children");
var REMOVE2 = /* @__PURE__ */ Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return void 0;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0; i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}

// node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "";
var FLOW_END = "";
var SCALAR2 = "";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case "\n":
    case "\r\n":
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case void 0:
    case " ":
    case "\n":
    case "\r":
    case "	":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(" ,[]{}\n\r	");
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
var Lexer = class {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "	")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === "\n")
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === "\n";
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === "\n" || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf("\n", this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "	") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "	")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      // fallthrough
      case void 0:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case void 0:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      // fallthrough
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf("\n", this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf("\n", cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent = 0;
    let ch;
    loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
      switch (ch) {
        case " ":
          indent += 1;
          break;
        case "\n":
          nl = i2;
          indent = 0;
          break;
        case "\r": {
          const next = this.buffer[i2 + 1];
          if (!next && !this.atEnd)
            return this.setNext("block-scalar");
          if (next === "\n")
            break;
        }
        // fallthrough
        default:
          break loop;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf("\n", cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "	") {
      while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i2 = nl - 1;
        let ch2 = this.buffer[i2];
        if (ch2 === "\r")
          ch2 = this.buffer[--i2];
        const lastChar = i2;
        while (ch2 === " ")
          ch2 = this.buffer[--i2];
        if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
          nl = i2;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === "\n") {
            i += 1;
            ch = "\n";
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === "\n") {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    let n = 0;
    loop: while (true) {
      switch (this.charAt(0)) {
        case "!":
          n += yield* this.pushTag();
          n += yield* this.pushSpaces(true);
          continue loop;
        case "&":
          n += yield* this.pushUntil(isNotAnchorChar);
          n += yield* this.pushSpaces(true);
          continue loop;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const inFlow = this.flowLevel > 0;
          const ch1 = this.charAt(1);
          if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
            if (!inFlow)
              this.indentNext = this.indentValue + 1;
            else if (this.flowKey)
              this.flowKey = false;
            n += yield* this.pushCount(1);
            n += yield* this.pushSpaces(true);
            continue loop;
          }
        }
      }
      break loop;
    }
    return n;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === "\n")
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === "\n")
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "	");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
};

// node_modules/yaml/browser/dist/parse/line-counter.js
var LineCounter = class {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
};

// node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0; i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0; i < list.length; ++i) {
    switch (list[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop: while (--i >= 0) {
    switch (prev[i].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break loop;
    }
  }
  while (prev[++i]?.type === "space") {
  }
  return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
  if (source.length < 1e5)
    Array.prototype.push.apply(target, source);
  else
    for (let i = 0; i < source.length; ++i)
      target.push(source[i]);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            arrayPushArray(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          arrayPushArray(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}
var Parser = class {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer();
    this.onNewLine = onNewLine;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map2 = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map2;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map2) {
    const it = map2.items[map2.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map2.indent)) {
            const prev = map2.items[map2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              map2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map2.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0; i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map2.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start2 = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start2 = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start2, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map2.items.push({ start, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map2.items.push({ start, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map2);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map2.items.push({ start });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq2) {
    const it = seq2.items[seq2.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq2.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq2.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq2.indent)) {
            const prev = seq2.items[seq2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              seq2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq2.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq2.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq2.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq2.indent) {
      const bv = this.startBlockValue(seq2);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map2 = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map2;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf("\n") + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf("\n", nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      // fallthrough
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
};

// node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter() || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function parse(src, reviver, options) {
  let _reviver = void 0;
  if (typeof reviver === "function") {
    _reviver = reviver;
  } else if (options === void 0 && reviver && typeof reviver === "object") {
    options = reviver;
  }
  const doc = parseDocument(src, options);
  if (!doc)
    return null;
  doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
  if (doc.errors.length > 0) {
    if (doc.options.logLevel !== "silent")
      throw doc.errors[0];
    else
      doc.errors = [];
  }
  return doc.toJS(Object.assign({ reviver: _reviver }, options));
}

// src/compendium.ts
var CHARS = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];
var CHAR_ABBR = {
  brawn: "Br",
  agility: "Ag",
  intellect: "Int",
  cunning: "Cun",
  willpower: "Will",
  presence: "Pr"
};
var ABBR_TO_CHAR = {
  br: "brawn",
  ag: "agility",
  int: "intellect",
  cun: "cunning",
  will: "willpower",
  pr: "presence"
};
function parseModOptions(text) {
  const t = text.trim().replace(/\.$/, "");
  if (!t || /^none\b/i.test(t)) return [];
  const parts = [];
  let depth = 0, cur = "";
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      parts.push(cur);
      cur = "";
    } else cur += ch;
  }
  parts.push(cur);
  return parts.map((p) => p.trim().replace(/^"|"$/g, "")).filter(Boolean).map((p) => {
    const m = /^(\d+)\s*x?\s+(.*?)(?:\s+Mods?)?\.?$/i.exec(p);
    const text2 = (m ? m[2] : p).replace(/^"|"$/g, "").replace(/\s+Mods?(\s*\()/i, "$1").trim();
    return { count: m ? Number(m[1]) : 1, text: text2 };
  });
}
var DEFAULT_FOLDERS = {
  skills: "Skills",
  species: "Species",
  careers: "Categories",
  specs: "Careers & Specializations",
  talents: "Talents",
  forcePowers: "Force Powers",
  signatures: "Signature Abilities",
  weapons: "Equipment/Weapons",
  armour: "Equipment/Armour",
  gear: "Equipment/Gear",
  attachments: "Equipment/Attachments"
};
var FM_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
function splitNote(text) {
  const m = FM_RE.exec(text);
  if (!m) return { fm: {}, body: text };
  let fm = {};
  try {
    fm = parse(m[1]) ?? {};
  } catch {
    fm = {};
  }
  return { fm, body: text.slice(m[0].length) };
}
var LINK_RE = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g;
function links(s) {
  const out = [];
  for (const m of s.matchAll(LINK_RE)) out.push({ target: m[1].trim(), label: (m[2] ?? m[1]).trim() });
  return out;
}
var num = (v) => {
  if (typeof v === "number") return v;
  if (typeof v === "string" && /^-?\d+$/.test(v.trim())) return Number(v);
  return null;
};
var str = (v) => v == null ? "" : typeof v === "string" ? v : typeof v === "number" || typeof v === "boolean" ? `${v}` : JSON.stringify(v);
var bool = (v) => v === true || v === "true";
var strList = (v) => Array.isArray(v) ? v.map(str) : v ? [str(v)] : [];
var basename = (p) => p.replace(/^.*\//, "").replace(/\.md$/, "");
var categoryNames = (fm) => strList(fm.categories).flatMap((c) => links(c).map((l) => l.target.replace(/^Category - /, "")));
function skillDisplay(note, type) {
  const base = note.replace(/\s*\([^)]*\)\s*$/, "");
  const dash = /^(.*?) - (.*)$/.exec(base);
  if (dash) return `${dash[1]} (${dash[2]})`;
  if (type === "Knowledge") return `Knowledge (${base})`;
  return base;
}
function cleanDescription(body) {
  const NOTICE = /^```\s*\n[^\n]*homebrew[^\n]*\n```\s*$/im;
  const cut = body.search(NOTICE);
  if (cut >= 0) {
    const before = body.slice(0, cut).split("\n").filter((l) => l.trim() && !/^(##\s|Source:|- \*\*)/.test(l));
    body = before.length ? body.slice(0, cut) : body.replace(NOTICE, "");
  }
  return body.split("\n").filter((l) => !/^- \*\*Items:\*\*/.test(l)).filter((l) => !/^##\s/.test(l) && !/^Source:/.test(l) && !/^\[\^[^\]]+\]:/.test(l)).filter((l) => !/^- \*\*(Activation|Ranked|Trees|Force Talent)/.test(l)).join("\n").replace(/\[\^[^\]]+\]/g, "").replace(/\n{3,}/g, "\n\n").trim();
}
function inFolder(path, folder) {
  return path.startsWith(folder.replace(/\/$/, "") + "/") && path.endsWith(".md") && !path.slice(folder.length + 1).includes("/");
}
function buildCompendium(files, folders = DEFAULT_FOLDERS) {
  const pick = (folder) => files.filter((f) => inFolder(f.path, folder)).map((f) => ({ name: basename(f.path), ...splitNote(f.text) }));
  const skills = [];
  for (const n of pick(folders.skills)) {
    const m = /\((Br|Ag|Int|Cun|Will|Pr)\)\s*$/i.exec(n.name);
    if (!m) continue;
    const cats = categoryNames(n.fm);
    const type = cats.includes("Combat Skills") ? "Combat" : cats.includes("Knowledge Skills") ? "Knowledge" : "General";
    skills.push({ name: n.name, display: skillDisplay(n.name, type), char: ABBR_TO_CHAR[m[1].toLowerCase()], type });
  }
  const species = pick(folders.species).filter((n) => num(n.fm.brawn) != null).map((n) => {
    const chars = Object.fromEntries(CHARS.map((c) => [c, num(n.fm[c]) ?? 2]));
    const lines = n.body.split("\n");
    const i = lines.findIndex((l) => /^- \*\*Special Abilities/.test(l));
    let abilities = str(n.fm.special_abilities);
    if (i >= 0) {
      const block = [];
      for (let j = i; j < lines.length && (lines[j].startsWith("- ") || lines[j].startsWith("  ")); j++) block.push(lines[j]);
      abilities = block.join("\n").replace(/\[\^[^\]]+\]/g, "");
    }
    return {
      name: n.name,
      chars,
      wound: num(n.fm.wound_threshold) ?? 10,
      strain: num(n.fm.strain_threshold) ?? 10,
      xp: num(n.fm.starting_xp) ?? 100,
      abilities,
      homebrew: bool(n.fm.homebrew),
      freeRanks: strList(n.fm.chargen_free_ranks),
      careerFreeRanks: num(n.fm.chargen_career_free_ranks),
      specFreeRanks: num(n.fm.chargen_spec_free_ranks),
      freeTalents: strList(n.fm.chargen_free_talents),
      rules: strList(n.fm.chargen_notes)
    };
  });
  const careers = pick(folders.careers).filter((n) => n.fm.career_skills && categoryNames(n.fm).includes("Careers")).map((n) => {
    const specBlock = /\*\*Specializations\*\*([\s\S]*?)(?:\*\*Signature Abilities\*\*|\n## |\n> |$)/.exec(n.body)?.[1] ?? "";
    const sigBlock = /\*\*Signature Abilities\*\*([\s\S]*?)(?:\n## |\n> |$)/.exec(n.body)?.[1] ?? "";
    return {
      name: n.name.replace(/^Category - /, ""),
      note: n.name,
      skills: strList(n.fm.career_skills).flatMap((s) => links(s).map((l) => l.target)),
      specs: links(specBlock).map((l) => l.target),
      signatures: links(sigBlock).map((l) => l.target),
      books: categoryNames(n.fm).filter((c) => c !== "Careers")
    };
  });
  const careerByName = new Map(careers.map((c) => [c.name, c]));
  const specs = pick(folders.specs).flatMap((n) => {
    const rows = [...n.body.matchAll(/^#### (\d+) XP\s*\n+(.*)$/gm)];
    if (rows.length !== 5) return [];
    const tree = rows.flatMap((r) => links(r[2]).slice(0, 4).map((l) => ({ talent: l.target, label: l.label })));
    if (tree.length !== 20) return [];
    const cats = categoryNames(n.fm);
    const bonus = /\*\*[^*\n]*Bonus Career Skills:\*\*(.*)$/m.exec(n.body)?.[1] ?? "";
    const careersOf = new Set(cats.filter((c) => careerByName.has(c)));
    for (const c of careers) if (c.specs.includes(n.name)) careersOf.add(c.name);
    const down = strList(n.fm.tree_links_down), right = strList(n.fm.tree_links_right);
    const ok = down.length === 4 && right.length === 5 && down.every((r) => /^[01]{4}$/.test(r)) && right.every((r) => /^[01]{3}$/.test(r));
    const bits = (r) => [...r].map((ch) => ch === "1");
    return [{
      name: n.name,
      careers: [...careersOf],
      universal: cats.includes("Universal"),
      bonusSkills: links(bonus).map((l) => l.target),
      tree,
      links: ok ? { down: down.map(bits), right: right.map(bits) } : void 0,
      homebrew: bool(n.fm.homebrew),
      respec: /\(reSpec\)$/.test(n.name),
      grantsForce: /gains? (?:a )?Force rating (?:of )?1/i.test(n.body)
    }];
  });
  const talents = pick(folders.talents).map((n) => ({
    name: n.name,
    display: str(n.fm.title || n.name).replace(/ talent$/, ""),
    activation: str(n.fm.activation),
    ranked: bool(n.fm.ranked),
    force: /\*Force talent\.\*/.test(n.body),
    description: cleanDescription(n.body),
    homebrew: bool(n.fm.homebrew)
  }));
  const forcePowers = pick(folders.forcePowers).map((n) => ({
    name: n.name,
    upgrades: [...n.body.matchAll(/^\*\*([^*\n]*Upgrade[^*\n]*):\*\*\s*(.*)$/gm)].map((m) => `${m[1]}: ${m[2].replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (_s, a, b) => b || a)}`),
    homebrew: bool(n.fm.homebrew)
  }));
  const signatures = pick(folders.signatures).map((n) => ({
    name: n.name,
    careers: categoryNames(n.fm).filter((c) => careerByName.has(c)),
    homebrew: bool(n.fm.homebrew)
  }));
  const weapons = pick(folders.weapons).map((n) => ({
    name: n.name,
    skill: str(n.fm.skill),
    damage: num(n.fm.damage) ?? 0,
    addsBrawn: bool(n.fm.damage_adds_brawn),
    crit: num(n.fm.crit),
    range: str(n.fm.range),
    encumbrance: num(n.fm.encumbrance),
    hardPoints: num(n.fm.hard_points),
    price: num(n.fm.price),
    rarity: num(n.fm.rarity),
    restricted: bool(n.fm.restricted),
    special: strList(n.fm.special),
    homebrew: bool(n.fm.homebrew)
  }));
  const armour = pick(folders.armour).map((n) => ({
    name: n.name,
    defense: num(n.fm.defense) ?? 0,
    soak: num(n.fm.soak) ?? 0,
    encumbrance: num(n.fm.encumbrance),
    hardPoints: num(n.fm.hard_points),
    price: num(n.fm.price),
    rarity: num(n.fm.rarity),
    restricted: bool(n.fm.restricted),
    homebrew: bool(n.fm.homebrew)
  }));
  const gear = pick(folders.gear).map((n) => ({
    name: n.name,
    encumbrance: num(n.fm.encumbrance),
    price: num(n.fm.price),
    rarity: num(n.fm.rarity),
    restricted: bool(n.fm.restricted),
    homebrew: bool(n.fm.homebrew)
  }));
  const attachments = pick(folders.attachments).map((n) => ({
    name: n.name,
    hardPoints: num(n.fm.hard_points_required),
    price: num(n.fm.price),
    rarity: num(n.fm.rarity),
    restricted: bool(n.fm.restricted),
    homebrew: bool(n.fm.homebrew),
    fits: ((cats) => cats.includes("Weapon Mod") ? "weapon" : cats.includes("Armor Mod") ? "armour" : cats.includes("Transportation Mod") ? "vehicle" : "")(categoryNames(n.fm)),
    base: (/^\*\*Base Modifiers:\*\*\s*(.*?)\\?$/m.exec(n.body)?.[1] ?? "").replace(/\[\^[^\]]+\]/g, "").trim(),
    options: parseModOptions((/^\*\*Modification Options:\*\*\s*(.*?)\\?$/m.exec(n.body)?.[1] ?? "").replace(/\[\^[^\]]+\]/g, ""))
  }));
  const byName = (a) => a.sort((x, y) => x.name.localeCompare(y.name));
  return {
    version: 1,
    builtAt: (/* @__PURE__ */ new Date()).toISOString(),
    skills: byName(skills),
    species: byName(species),
    careers: byName(careers),
    specs: byName(specs),
    talents: byName(talents),
    forcePowers: byName(forcePowers),
    signatures: byName(signatures),
    weapons: byName(weapons),
    armour: byName(armour),
    gear: byName(gear),
    attachments: byName(attachments)
  };
}
var Index = class {
  constructor(c) {
    this.c = c;
    const m = (a) => new Map(a.map((x) => [x.name, x]));
    for (const s of c.skills) {
      this.skill.set(s.name, s);
      this.skill.set(s.display.toLowerCase(), s);
    }
    this.species = m(c.species);
    this.career = m(c.careers);
    this.spec = m(c.specs);
    this.talent = m(c.talents);
    this.forcePower = m(c.forcePowers);
    this.signature = m(c.signatures);
    this.weapon = m(c.weapons);
    this.armour = m(c.armour);
    this.gear = m(c.gear);
    this.attachment = m(c.attachments);
  }
  c;
  skill = /* @__PURE__ */ new Map();
  species;
  career;
  spec;
  talent;
  forcePower;
  signature;
  weapon;
  armour;
  gear;
  attachment;
  /** Resolve a skill from a note name ("Ranged - Heavy (Ag)") or a display name ("Ranged (Heavy)"). */
  findSkill(nameOrDisplay) {
    const direct = this.skill.get(nameOrDisplay) ?? this.skill.get(nameOrDisplay.toLowerCase()) ?? this.skill.get(`knowledge (${nameOrDisplay.toLowerCase()})`);
    if (direct) return direct;
    const norm2 = (s) => s.toLowerCase().replace(/[^a-z]+/g, " ").trim();
    for (const part of nameOrDisplay.split("/")) {
      const hit = this.c.skills.find((s) => norm2(s.display) === norm2(part));
      if (hit) return hit;
    }
    return void 0;
  }
};

// src/model.ts
var ADVERSARY_TYPES = ["Minion", "Rival", "Nemesis"];
function newCharacter(name = "New Character") {
  return {
    format: "swrpg-chargen",
    version: 1,
    name,
    player: "",
    game: "EotE",
    species: "",
    speciesNotes: "",
    career: "",
    specs: [],
    creationDone: false,
    charBuys: {},
    charBonus: {},
    skills: {},
    extraCareerSkills: [],
    freeCareerRanks: 4,
    freeSpecRanks: 2,
    speciesFreeRanks: 0,
    forceRatingBase: 0,
    powers: [],
    purchases: [],
    xpStart: null,
    xpBonus: [],
    xpLog: [],
    credits: 500,
    obligations: [],
    duties: [],
    morality: null,
    motivations: [],
    inventory: [],
    bonuses: { wounds: 0, strain: 0, soak: 0, defMelee: 0, defRanged: 0 },
    description: { gender: "", age: "", height: "", build: "", hair: "", eyes: "", features: "", background: "" }
  };
}
function newNpcData() {
  return {
    type: "Rival",
    chars: { brawn: 2, agility: 2, intellect: 2, cunning: 2, willpower: 2, presence: 2 },
    skills: {},
    talents: [],
    abilities: [],
    soak: null,
    wounds: null,
    strain: null,
    defMelee: null,
    defRanged: null,
    groupSize: 3,
    template: "",
    tactics: ""
  };
}
function newNpc(name = "New NPC", type = "Rival") {
  const c = newCharacter(name);
  c.kind = "npc";
  c.credits = 0;
  c.npc = { ...newNpcData(), type };
  return c;
}
var isNpc = (c) => c.kind === "npc" && !!c.npc;
function normalise(raw) {
  const base = newCharacter();
  if (!raw || typeof raw !== "object") return base;
  const r = raw;
  const skills = Object.fromEntries(Object.entries(r.skills ?? {}).filter(([, e]) => (e?.free ?? 0) || (e?.bought ?? 0)));
  const inventory = (r.inventory ?? []).map((i) => {
    const raw2 = i;
    const legacyCustom = raw2.kind === "custom";
    const item = {
      ...raw2,
      kind: legacyCustom ? "gear" : raw2.kind,
      attachments: (raw2.attachments ?? []).map((a) => typeof a === "string" ? { name: a } : a)
    };
    if (legacyCustom) item.custom = true;
    return item;
  });
  const npc = r.kind === "npc" ? { ...newNpcData(), ...r.npc ?? {}, chars: { ...newNpcData().chars, ...r.npc?.chars ?? {} } } : void 0;
  return {
    ...base,
    ...r,
    ...npc ? { npc } : {},
    inventory,
    bonuses: { ...base.bonuses, ...r.bonuses ?? {} },
    description: { ...base.description, ...r.description ?? {} },
    skills,
    format: "swrpg-chargen",
    version: 1
  };
}

// src/items.ts
var TWEAK_LABEL = {
  "damage+1": "damage +1",
  "crit-1": "crit \u22121 (min 1)",
  "enc-2": "encumbrance \u22122 (min 1)",
  "defense+1": "defence +1",
  "soak+1": "soak +1",
  "hp+1": "hard points +1"
};
var TALENT_TWEAKS = {
  "Jury Rigged talent": {
    effects: { weapon: ["damage+1", "crit-1", "enc-2"], armour: ["defense+1", "enc-2"], gear: [] },
    uses: "ranks",
    perItem: 1,
    note: "One personal weapon or armour per rank; only while the character uses it."
  },
  "Tinkerer talent": {
    effects: { weapon: ["hp+1"], armour: ["hp+1"], gear: ["hp+1"] },
    uses: "ranks",
    perItem: 1,
    note: "+1 hard point on one item per rank, once per item."
  },
  "Intuitive Improvements talent": {
    effects: { weapon: ["hp+1"], armour: ["hp+1"], gear: ["hp+1"] },
    uses: "unlimited",
    perItem: 2,
    note: "Spend 2 Force points after a repair/craft check: +1 hard point, at most +2 per item."
  }
};
var OTHER_TWEAKS = ["damage+1", "crit-1", "enc-2", "defense+1", "soak+1", "hp+1"];
function applyTweak(st, t) {
  switch (t.effect) {
    case "damage+1":
      st.damage += 1;
      break;
    case "crit-1":
      if (st.crit != null) st.crit = Math.max(1, st.crit - 1);
      break;
    case "enc-2":
      if (st.encumbrance != null) st.encumbrance = Math.max(1, st.encumbrance - 2);
      break;
    case "defense+1":
      st.defense += 1;
      break;
    case "soak+1":
      st.soak += 1;
      break;
    case "hp+1":
      st.hardPoints = (st.hardPoints ?? 0) + 1;
      break;
  }
}
var unlink = (s) => s.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/\*\*/g, "");
function addQuality(list, name, n) {
  const i = list.findIndex((q) => q.toLowerCase().replace(/\s+\d+$/, "") === name.toLowerCase());
  if (i < 0) {
    list.push(n == null ? name : `${name} ${n}`);
    return;
  }
  const m = /^(.*?)\s+(\d+)$/.exec(list[i]);
  if (m && n != null) list[i] = `${m[1]} ${Number(m[2]) + n}`;
}
function applyEffect(st, raw, times = 1) {
  const text = unlink(raw);
  let hit = false;
  for (const clause of text.split(/[,;]|\.\s/)) {
    const c = clause.trim();
    if (!c || /\b(versus|against|when|while|if|personal scale|planetary scale)\b/i.test(c)) continue;
    let m;
    if ((m = /^Damage\s*([+-]\d+)/i.exec(c)) || (m = /increases? (?:the weapon'?s? )?(?:base )?damage by \+?(\d+)/i.exec(c))) {
      st.damage += Number(m[1]) * times;
      hit = true;
    } else if (m = /decreases? (?:the weapon'?s? )?(?:base )?damage by (\d+)/i.exec(c)) {
      st.damage -= Number(m[1]) * times;
      hit = true;
    } else if ((m = /^(?:Critical|Crit)(?: Rating)?\s*-(\d+)/i.exec(c)) || (m = /(?:decreases?|reduces?|lowers?) (?:the weapon'?s? )?crit(?:ical)?(?: rating)? by (\d+)/i.exec(c))) {
      if (st.crit != null) st.crit = Math.max(1, st.crit - Number(m[1]) * times);
      hit = true;
    } else if (m = /^(?:Critical|Crit)(?: Rating)?\s*\+(\d+)/i.exec(c)) {
      if (st.crit != null) st.crit += Number(m[1]) * times;
      hit = true;
    } else if (m = /^(?:Item|Weapon|Armou?r) Quality \(([A-Za-z' -]+?)\s*\+?(\d+)?\)/i.exec(c)) {
      for (let k = 0; k < times; k++) addQuality(st.qualities, m[1].trim(), m[2] ? Number(m[2]) : null);
      hit = true;
    } else if (m = /^(?:Hard Points?|HP)\s*([+-]\d+)/i.exec(c)) {
      st.hardPoints = (st.hardPoints ?? 0) + Number(m[1]) * times;
      hit = true;
    } else if (m = /^(?:Encumbrance|ENC)\s*([+-]\d+)/i.exec(c)) {
      st.encumbrance = (st.encumbrance ?? 0) + Number(m[1]) * times;
      hit = true;
    } else if ((m = /^Soak\s*\+(\d+)/i.exec(c)) || (m = /increases? (?:the armou?r'?s? )?soak(?: value)? by \+?(\d+)/i.exec(c))) {
      st.soak += Number(m[1]) * times;
      hit = true;
    } else if ((m = /^(?:Ranged |Melee )?Defen[cs]e\s*\+(\d+)/i.exec(c)) || (m = /increases? (?:the armou?r'?s? )?(?:ranged |melee )?defen[cs]e by \+?(\d+)/i.exec(c))) {
      st.defense += Number(m[1]) * times;
      hit = true;
    } else if (m = /^(Accurate|Pierce|Vicious|Breach|Disorient|Stun|Ensnare|Knockdown|Defensive|Deflection|Blast|Burn|Concussive|Sunder|Superior|Cortosis|Inaccurate|Cumbersome|Unwieldy)\s*([+-]?\d+)?$/i.exec(c)) {
      for (let k = 0; k < times; k++) addQuality(st.qualities, m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(), m[2] ? Number(m[2]) : null);
      hit = true;
    } else if (m = /(?:grants?|gains?|gives?) (?:the (?:weapon|armou?r) )?the ([A-Z][A-Za-z]+)(?: (\d+))? quality/i.exec(c)) {
      addQuality(st.qualities, m[1], m[2] ? Number(m[2]) : null);
      hit = true;
    }
  }
  return hit;
}
function itemStats(i, ix) {
  const w = i.kind === "weapon" ? ix.weapon.get(i.name) : void 0;
  const a = i.kind === "armour" ? ix.armour.get(i.name) : void 0;
  const g = i.kind === "gear" ? ix.gear.get(i.name) : void 0;
  const st = {
    skill: w?.skill ?? "",
    damage: w?.damage ?? 0,
    addsBrawn: w?.addsBrawn ?? false,
    crit: w?.crit ?? null,
    range: w?.range ?? "",
    qualities: [...w?.special ?? []],
    encumbrance: w?.encumbrance ?? a?.encumbrance ?? g?.encumbrance ?? null,
    soak: a?.soak ?? 0,
    defense: a?.defense ?? 0,
    hardPoints: w?.hardPoints ?? a?.hardPoints ?? null,
    price: w?.price ?? a?.price ?? g?.price ?? null,
    notes: []
  };
  const s = i.stats ?? {};
  if (s.skill !== void 0) st.skill = s.skill;
  if (s.damage !== void 0) st.damage = s.damage;
  if (s.addsBrawn !== void 0) st.addsBrawn = s.addsBrawn;
  if (s.crit !== void 0) st.crit = s.crit;
  if (s.range !== void 0) st.range = s.range;
  if (s.special !== void 0) st.qualities = s.special.split(",").map((x) => x.trim()).filter(Boolean);
  if (s.encumbrance !== void 0) st.encumbrance = s.encumbrance;
  if (s.soak !== void 0) st.soak = s.soak;
  if (s.defense !== void 0) st.defense = s.defense;
  if (s.hardPoints !== void 0) st.hardPoints = s.hardPoints;
  if (s.price !== void 0) st.price = s.price;
  for (const t of i.tweaks ?? []) applyTweak(st, t);
  for (const att of i.attachments) {
    const def = ix.attachment.get(att.name);
    if (!def) continue;
    if (def.base && !applyEffect(st, def.base)) st.notes.push(`${att.name}: ${unlink(def.base)}`);
    for (const [opt, n] of Object.entries(att.mods ?? {})) {
      if (!n) continue;
      if (!applyEffect(st, opt, n)) st.notes.push(`${att.name} mod${n > 1 ? ` \xD7${n}` : ""}: ${unlink(opt)}`);
    }
  }
  return st;
}
function hardPointsUsed(i, ix) {
  return i.attachments.reduce((a, x) => a + (ix.attachment.get(x.name)?.hardPoints ?? 0), 0);
}

// src/powers.ts
var nodeId = (n) => `${n.row},${n.col}`;
function nodeAt(t, r, c) {
  return t.nodes.find((n) => n.row === r && c >= n.col && c < n.col + n.span);
}
function joined(t, n) {
  const out = /* @__PURE__ */ new Set();
  for (let c = n.col; c < n.col + n.span; c++) {
    if (n.row > 0 && t.down[n.row - 1]?.[c]) {
      const m = nodeAt(t, n.row - 1, c);
      if (m) out.add(m);
    }
    if (t.down[n.row]?.[c]) {
      const m = nodeAt(t, n.row + 1, c);
      if (m) out.add(m);
    }
  }
  if (n.col > 0 && t.right[n.row]?.[n.col - 1]) {
    const m = nodeAt(t, n.row, n.col - 1);
    if (m) out.add(m);
  }
  const last = n.col + n.span - 1;
  if (last < 3 && t.right[n.row]?.[last]) {
    const m = nodeAt(t, n.row, last + 1);
    if (m) out.add(m);
  }
  out.delete(n);
  return [...out];
}
function connected(t, owned) {
  const own = new Set(owned);
  const seen = /* @__PURE__ */ new Set();
  const stack = t.nodes.filter((n) => n.row === 0 && own.has(nodeId(n)));
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(nodeId(n))) continue;
    seen.add(nodeId(n));
    for (const m of joined(t, n)) if (own.has(nodeId(m)) && !seen.has(nodeId(m))) stack.push(m);
  }
  return seen;
}
function buyable(t, owned, n) {
  return n.row === 0 || connected(t, [...owned, nodeId(n)]).has(nodeId(n));
}
function treeCost(t, owned) {
  if (!t) return 0;
  return t.nodes.filter((n) => owned.includes(nodeId(n))).reduce((a, n) => a + n.cost, 0);
}

// src/rules.ts
var CREATION_SKILL_CAP = 2;
var SKILL_CAP = 5;
var CREATION_CHAR_CAP = 5;
var CHAR_CAP = 6;
var talentRow = (cell2) => Math.floor(cell2 / 4);
var talentCost = (cell2) => 5 * (talentRow(cell2) + 1);
function charStepCost(newRank) {
  return 10 * newRank;
}
function skillStepCost(newRank, career) {
  return 5 * newRank + (career ? 0 : 5);
}
function specCostFor(k, inCareer) {
  return 10 * k + (inCareer ? 0 : 10);
}
var Rules = class {
  constructor(ix) {
    this.ix = ix;
  }
  ix;
  species(c) {
    return this.ix.species.get(c.species);
  }
  career(c) {
    return this.ix.career.get(c.career);
  }
  baseChar(c, k) {
    return this.species(c)?.chars[k] ?? 2;
  }
  char(c, k) {
    if (isNpc(c)) return c.npc.chars[k] ?? 1;
    return this.baseChar(c, k) + (c.charBuys[k] ?? 0) + (c.charBonus[k] ?? 0) + this.dedication(c, k) + this.upgradeChar(c, k);
  }
  /** Characteristic increases from upgrades (droid hardware, cybernetics…). */
  upgradeChar(c, k) {
    return (c.upgrades ?? []).reduce((a, u) => a + (u.chars[k] ?? 0), 0);
  }
  /** Rank cap for one skill: 5 after creation; 2 during it, or 3 when an upgrade grants ranks in it
   *  (Memory Cores and Motivators: programming ranks stack with career/specialisation ranks to a maximum of 3). */
  skillCap(c, skill) {
    return c.creationDone ? SKILL_CAP : c.mcam && this.grantedRanks(c, skill) ? CREATION_SKILL_CAP + 1 : CREATION_SKILL_CAP;
  }
  /** Skill ranks granted by upgrades. */
  grantedRanks(c, skill) {
    return (c.upgrades ?? []).reduce((a, u) => a + u.skills.filter((s) => s === skill).length, 0);
  }
  /** Dedication ranks whose chosen characteristic is k. */
  dedication(c, k) {
    let n = 0;
    for (const e of c.specs) {
      const sp = this.ix.spec.get(e.name);
      if (!sp) continue;
      for (const i of e.talents) if (sp.tree[i]?.talent === "Dedication talent" && e.choices?.[i] === k) n++;
    }
    return n;
  }
  careerSkills(c) {
    const s = new Set(this.career(c)?.skills ?? []);
    for (const e of c.specs) for (const k of this.ix.spec.get(e.name)?.bonusSkills ?? []) s.add(k);
    for (const k of c.extraCareerSkills) s.add(k);
    return s;
  }
  isInCareer(c, spec) {
    return spec.universal || !!c.career && spec.careers.includes(c.career);
  }
  nextSpecCost(c, spec) {
    return specCostFor(c.specs.length + 1, this.isInCareer(c, spec));
  }
  skillRank(c, name) {
    if (isNpc(c)) {
      if (!(name in c.npc.skills)) return 0;
      return c.npc.type === "Minion" ? Math.max(0, Math.min(SKILL_CAP, c.npc.groupSize - 1)) : c.npc.skills[name];
    }
    const e = c.skills[name];
    return (e?.free ?? 0) + (e?.bought ?? 0) + this.grantedRanks(c, name);
  }
  skillXp(c, name, career = this.careerSkills(c).has(name)) {
    const e = c.skills[name];
    if (!e) return 0;
    let xp = 0;
    const start = (e.free ?? 0) + this.grantedRanks(c, name);
    for (let r = start + 1; r <= start + (e.bought ?? 0); r++) xp += skillStepCost(r, career);
    return xp;
  }
  /** Ranks per talent note across every tree (ranked talents stack). */
  talentRanks(c) {
    const m = /* @__PURE__ */ new Map();
    if (isNpc(c)) {
      for (const t of c.npc.talents) {
        const cur = m.get(t.name);
        m.set(t.name, { ranks: (cur?.ranks ?? 0) + Math.max(1, t.ranks), label: this.ix.talent.get(t.name)?.display ?? t.name.replace(/ talent$/, "") });
      }
      return m;
    }
    for (const t of this.species(c)?.freeTalents ?? []) {
      if (t.includes("|")) continue;
      const cur = m.get(t);
      m.set(t, { ranks: (cur?.ranks ?? 0) + 1, label: this.ix.talent.get(t)?.display ?? t.replace(/ talent$/, "") });
    }
    for (const u of c.upgrades ?? []) for (const t of u.talents) {
      const cur = m.get(t);
      m.set(t, { ranks: (cur?.ranks ?? 0) + 1, label: cur?.label ?? this.ix.talent.get(t)?.display ?? t.replace(/ talent$/, "") });
    }
    for (const t of c.extraTalents ?? []) {
      const cur = m.get(t.name);
      m.set(t.name, { ranks: (cur?.ranks ?? 0) + Math.max(1, t.ranks), label: cur?.label ?? this.ix.talent.get(t.name)?.display ?? t.name.replace(/ talent$/, "") });
    }
    for (const e of c.specs) {
      const sp = this.ix.spec.get(e.name);
      if (!sp) continue;
      for (const i of [...e.talents].sort((a, b) => a - b)) {
        const cell2 = sp.tree[i];
        if (!cell2) continue;
        const cur = m.get(cell2.talent);
        m.set(cell2.talent, { ranks: (cur?.ranks ?? 0) + 1, label: cur?.label ?? this.ix.talent.get(cell2.talent)?.display ?? cell2.label });
      }
    }
    return m;
  }
  ranksOf(c, talentNote) {
    return this.talentRanks(c).get(talentNote)?.ranks ?? 0;
  }
  /** Neighbours of a cell that are joined to it: from the spec's link data, or every neighbour if unknown. */
  neighbours(spec, i) {
    const row = Math.floor(i / 4), col = i % 4;
    const L = spec?.links;
    const out = [];
    if (row > 0 && (!L || L.down[row - 1][col])) out.push(i - 4);
    if (row < 4 && (!L || L.down[row][col])) out.push(i + 4);
    if (col > 0 && (!L || L.right[row][col - 1])) out.push(i - 1);
    if (col < 3 && (!L || L.right[row][col])) out.push(i + 1);
    return out;
  }
  /**
   * Can this tree cell be bought? Row 1 always; otherwise it must join (through bought boxes) to row 1.
   * Without link data in the note this assumes every neighbour is joined, so it can allow a buy
   * a real tree's gaps would forbid, never the reverse.
   */
  reachable(spec, owned, cell2) {
    return cell2 < 4 || this.connectedToTop(spec, [...owned, cell2], cell2);
  }
  /** Flood-fill from the top row over bought, joined boxes. */
  connectedToTop(spec, owned, cell2) {
    const set2 = new Set(owned);
    const seen = /* @__PURE__ */ new Set();
    const stack = owned.filter((i) => i < 4);
    while (stack.length) {
      const i = stack.pop();
      if (seen.has(i)) continue;
      seen.add(i);
      for (const n of this.neighbours(spec, i)) if (set2.has(n) && !seen.has(n)) stack.push(n);
    }
    return seen.has(cell2);
  }
  xpAvailableTotal(c) {
    const start = c.xpStart ?? this.species(c)?.xp ?? 0;
    return start + c.xpBonus.reduce((a, b) => a + b.amount, 0) + c.xpLog.reduce((a, b) => a + b.amount, 0);
  }
  xpBreakdown(c) {
    let characteristics = 0;
    for (const k of CHARS) {
      const base = this.baseChar(c, k);
      for (let r = base + 1; r <= base + (c.charBuys[k] ?? 0); r++) characteristics += charStepCost(r);
    }
    const career = this.careerSkills(c);
    let skills = 0;
    for (const name of Object.keys(c.skills)) skills += this.skillXp(c, name, career.has(name));
    const specializations = c.specs.reduce((a, s) => a + s.cost, 0);
    const talents = c.specs.reduce((a, s) => a + s.talents.reduce((b, i) => b + talentCost(i), 0), 0) + (c.extraTalents ?? []).reduce((a, t) => a + t.cost, 0);
    const treeXp = (kind) => c.powers.filter((p) => p.kind === kind).reduce((a, p) => a + treeCost(this.powerTree(p.kind, p.name), p.nodes), 0);
    const force = treeXp("force") + c.purchases.filter((p) => p.kind === "force").reduce((a, p) => a + p.cost, 0);
    const signature = treeXp("signature") + c.purchases.filter((p) => p.kind === "signature").reduce((a, p) => a + p.cost, 0);
    const other = c.purchases.filter((p) => p.kind === "other").reduce((a, p) => a + p.cost, 0);
    const upgrades = (c.upgrades ?? []).reduce((a, u) => a + u.cost, 0);
    const spent = characteristics + skills + specializations + talents + force + signature + other + upgrades;
    const total = this.xpAvailableTotal(c);
    return { characteristics, skills, specializations, talents, force, signature, other, upgrades, spent, total, available: total - spent };
  }
  powerTree(kind, name) {
    return (kind === "force" ? this.ix.forcePower.get(name) : this.ix.signature.get(name))?.tree;
  }
  derived(c) {
    const br = this.char(c, "brawn"), wil = this.char(c, "willpower");
    const sp = this.species(c);
    const r = (t) => this.ranksOf(c, t);
    const worn = c.inventory.filter((i) => i.kind === "armour" && i.equipped).map((i) => itemStats(i, this.ix));
    const armourSoak = worn.reduce((a, x) => a + x.soak, 0);
    const armourDef = worn.reduce((m, x) => Math.max(m, x.defense), 0);
    let enc = 0;
    for (const i of c.inventory.filter((x) => x.equipped)) {
      const e = itemStats(i, this.ix).encumbrance ?? 0;
      enc += Math.max(0, e - (i.kind === "armour" && i.equipped ? 3 : 0)) * (i.qty || 1);
    }
    if (isNpc(c)) {
      const n = c.npc;
      return {
        wounds: n.wounds ?? (n.type === "Minion" ? br + 3 : (sp?.wound ?? 10) + br + 2 * r("Toughened talent")),
        strain: n.type === "Nemesis" ? n.strain ?? (sp?.strain ?? 10) + wil + r("Grit talent") : 0,
        soak: n.soak ?? br + armourSoak + r("Enduring talent"),
        defMelee: n.defMelee ?? armourDef + r("Defensive talent"),
        defRanged: n.defRanged ?? armourDef + r("Defensive talent"),
        encumbrance: enc,
        encThreshold: 5 + br,
        forceRating: r("Force Rating talent") + c.forceRatingBase,
        obligation: 0,
        duty: 0
      };
    }
    return {
      wounds: (sp?.wound ?? 10) + br + 2 * r("Toughened talent") + c.bonuses.wounds,
      strain: (sp?.strain ?? 10) + wil + r("Grit talent") + c.bonuses.strain,
      soak: br + armourSoak + r("Enduring talent") + c.bonuses.soak,
      defMelee: armourDef + r("Defensive talent") + c.bonuses.defMelee,
      defRanged: armourDef + r("Defensive talent") + c.bonuses.defRanged,
      encumbrance: enc,
      encThreshold: 5 + br,
      forceRating: Math.max(c.forceRatingBase, c.specs.some((e) => this.ix.spec.get(e.name)?.grantsForce) ? 1 : 0) + r("Force Rating talent"),
      obligation: c.obligations.reduce((a, o) => a + o.value, 0),
      duty: c.duties.reduce((a, o) => a + o.value, 0)
    };
  }
  /** Ability (green) and proficiency (yellow) dice for a characteristic + skill rank. */
  pool(charVal, rank) {
    return { proficiency: Math.min(charVal, rank), ability: Math.max(charVal, rank) - Math.min(charVal, rank) };
  }
  skillPool(c, s) {
    return this.pool(this.char(c, s.char), this.skillRank(c, s.name));
  }
  /** NPCs: only the checks that still apply without XP. */
  npcWarnings(c) {
    const w = [];
    const n = c.npc;
    if (c.species && !this.species(c)) w.push(`Species "${c.species}" isn't in the vault.`);
    for (const k of CHARS) if ((n.chars[k] ?? 0) < 1 || (n.chars[k] ?? 0) > 7) w.push(`${k} is ${n.chars[k]}; adversaries run 1\u20137.`);
    if (n.type === "Minion" && n.talents.some((t) => t.name === "Adversary talent")) w.push("Minions don't usually get Adversary.");
    for (const t of n.talents) if (!this.ix.talent.has(t.name) && / talent$/.test(t.name)) w.push(`Talent "${t.name}" isn't in the vault.`);
    for (const i of c.inventory) {
      const st = itemStats(i, this.ix);
      if (st.hardPoints != null && hardPointsUsed(i, this.ix) > st.hardPoints) w.push(`${i.name}: attachments use more hard points than it has.`);
    }
    return w;
  }
  warnings(c) {
    if (isNpc(c)) return this.npcWarnings(c);
    const w = [];
    const xp = this.xpBreakdown(c);
    if (!c.species) w.push("No species chosen.");
    else if (!this.species(c)) w.push(`Species "${c.species}" isn't in the vault.`);
    if (!c.career) w.push("No career chosen.");
    if (!c.specs.length) w.push("No starting specialisation.");
    if (xp.available < 0) w.push(`Overspent by ${-xp.available} XP.`);
    for (const k of CHARS) {
      const bought = this.baseChar(c, k) + (c.charBuys[k] ?? 0);
      if (bought > CREATION_CHAR_CAP) w.push(`${k} is ${bought} \u2014 characteristics can't exceed ${CREATION_CHAR_CAP} at creation.`);
      if (this.char(c, k) > CHAR_CAP) w.push(`${k} exceeds ${CHAR_CAP}.`);
    }
    const cap = c.creationDone ? SKILL_CAP : CREATION_SKILL_CAP;
    let free = 0;
    for (const [name, e] of Object.entries(c.skills)) {
      free += e.free ?? 0;
      const rank = this.skillRank(c, name);
      const capHere = Math.max(cap, this.skillCap(c, name));
      if (rank > capHere) w.push(`${this.ix.findSkill(name)?.display ?? name} is rank ${rank}; the cap ${c.creationDone ? "" : "at creation "}is ${capHere}.`);
      if ((e.free ?? 0) > 2) w.push(`${this.ix.findSkill(name)?.display ?? name} has ${e.free} free ranks (more than 2 is unusual).`);
    }
    const budget = c.freeCareerRanks + c.freeSpecRanks + c.speciesFreeRanks;
    const careerSet = this.careerSkills(c);
    const offCareer = Object.entries(c.skills).filter(([n, e]) => (e.free ?? 0) && !careerSet.has(n)).reduce((a, [, e]) => a + (e.free ?? 0), 0);
    if (offCareer > c.speciesFreeRanks) w.push(`${offCareer} free rank${offCareer > 1 ? "s are" : " is"} in non-career skills, but only species ranks (${c.speciesFreeRanks}) can go there.`);
    if (free > budget) w.push(`${free} free skill ranks assigned, budget is ${budget} (career ${c.freeCareerRanks} + specialisation ${c.freeSpecRanks} + species ${c.speciesFreeRanks}).`);
    for (const e of c.specs) {
      const sp = this.ix.spec.get(e.name);
      if (!sp) {
        w.push(`Specialisation "${e.name}" isn't in the vault.`);
        continue;
      }
      for (const i of e.talents) {
        const cell2 = sp.tree[i];
        if (!this.connectedToTop(sp, e.talents, i)) w.push(`${sp.name}: "${cell2?.label}" isn't joined to a bought talent path from the top row.`);
        if (cell2?.talent === "Dedication talent" && !e.choices?.[i]) w.push(`${sp.name}: choose a characteristic for Dedication.`);
        if (this.ix.talent.get(cell2?.talent ?? "")?.force && this.derived(c).forceRating < 1) w.push(`${sp.name}: "${cell2?.label}" is a Force talent, but the character's Force rating is 0.`);
      }
    }
    const ranks = this.talentRanks(c);
    for (const [talent, rule] of Object.entries(TALENT_TWEAKS)) {
      const label = this.ix.talent.get(talent)?.display ?? talent.replace(/ talent$/, "");
      const users = c.inventory.filter((i) => i.tweaks?.some((t) => t.source === talent));
      if (!users.length) continue;
      const have = ranks.get(talent)?.ranks ?? 0;
      if (!have) w.push(`${label} is applied to gear, but the character doesn't have the talent.`);
      else if (rule.uses === "ranks" && users.length > have) w.push(`${label} is on ${users.length} items; ${have} rank${have > 1 ? "s" : ""} allow${have > 1 ? "" : "s"} ${have}.`);
      for (const i of users) {
        const n = i.tweaks.filter((t) => t.source === talent).length;
        if (n > rule.perItem) w.push(`${i.name}: ${label} applied ${n} times; the limit is ${rule.perItem} per item.`);
      }
    }
    for (const i of c.inventory) {
      const used = hardPointsUsed(i, this.ix), cap2 = itemStats(i, this.ix).hardPoints ?? 0;
      if (used > cap2) w.push(`${i.name}: attachments use ${used} hard points, it has ${cap2}.`);
    }
    const fr = this.derived(c).forceRating;
    for (const p of c.powers) {
      const t = this.powerTree(p.kind, p.name);
      if (!t) {
        w.push(`${p.name}: no tree data any more (dataset removed?).`);
        continue;
      }
      if (p.kind === "force" && p.nodes.length && fr < Math.max(1, t.minForceRating)) w.push(`${p.name} needs Force rating ${Math.max(1, t.minForceRating)}; the character has ${fr}.`);
      const ok = connected(t, p.nodes);
      for (const id of p.nodes) if (!ok.has(id)) w.push(`${p.name}: \u201C${t.nodes.find((n) => `${n.row},${n.col}` === id)?.name ?? id}\u201D isn't joined to the base ability.`);
      if (p.kind === "signature" && p.nodes.length) w.push(`${p.name}: signature abilities need the bottom-row talents of an in-career specialisation that connect to it \u2014 check against the tree.`);
    }
    return w;
  }
};

// src/sheet.ts
var cell = (s) => s.replace(/\|/g, "\\|").replace(/\n+/g, " ");
var CHAR_NAME = {
  brawn: "Brawn",
  agility: "Agility",
  intellect: "Intellect",
  cunning: "Cunning",
  willpower: "Willpower",
  presence: "Presence"
};
var unlink2 = (s) => s.replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (_m, a, b) => b || a);
function dice(proficiency, ability) {
  return "\u{1F7E1}".repeat(proficiency) + "\u{1F7E2}".repeat(ability) || "\u2014";
}
function portraitMd(c, width = 260) {
  const p = c.portrait?.trim();
  if (!p) return [];
  return [/^https?:\/\//i.test(p) ? `![${c.name}|${width}](${p})` : `![[${p}|${width}]]`, ""];
}
function renderSheet(c, rules, opt) {
  const ix = rules.ix;
  const L = (target, label = target, inTable = false) => opt.links ? `[[${target}${label !== target ? (inTable ? "\\|" : "|") + label : ""}]]` : label;
  const LT = (target, label = target) => L(target, label, true);
  const out = [];
  const d = rules.derived(c);
  const xp = rules.xpBreakdown(c);
  const career = rules.career(c);
  const careerSkills = rules.careerSkills(c);
  const idLine = [
    c.species ? L(c.species) : "\u2014",
    career ? L(career.note, career.name) : c.career || "\u2014",
    c.specs.map((s) => ix.spec.get(s.name)?.fromDataset ? s.name : L(s.name)).join(", ") || "\u2014"
  ].join(" \xB7 ");
  out.push(...portraitMd(c));
  out.push(`> [!abstract] ${idLine}`);
  const meta = [c.player && `**Player:** ${c.player}`, `**Setting:** ${c.game}`, c.mcam && "**Homebrew:** Memory Cores and Motivators", `**XP:** ${xp.total} earned \xB7 ${xp.available} unspent`, `**Credits:** ${c.credits.toLocaleString("en-GB")}`].filter(Boolean);
  out.push(`> ${meta.join(" \xB7 ")}`, "");
  out.push("## Characteristics", "");
  out.push(`| ${CHARS.map((k) => L(CHAR_NAME[k], CHAR_NAME[k], true)).join(" | ")} |`);
  out.push(`|${CHARS.map(() => ":-:").join("|")}|`);
  out.push(`| ${CHARS.map((k) => `**${rules.char(c, k)}**`).join(" | ")} |`, "");
  out.push(`| Wounds | Strain | Soak | Defence (M / R) | Encumbrance | Force rating |`);
  out.push(`|:-:|:-:|:-:|:-:|:-:|:-:|`);
  out.push(`| ${d.wounds} | ${d.strain} | ${d.soak} | ${d.defMelee} / ${d.defRanged} | ${d.encumbrance} / ${d.encThreshold} | ${d.forceRating || "\u2014"} |`, "");
  out.push("## Skills", "");
  for (const type of ["General", "Combat", "Knowledge"]) {
    const list = ix.c.skills.filter((s) => s.type === type);
    out.push(`| ${type} skill | Career | Rank | Dice |`, "|:--|:-:|:-:|:--|");
    for (const s of list) out.push(skillRow(s));
    out.push("");
  }
  function skillRow(s) {
    const rank = rules.skillRank(c, s.name);
    const p = rules.skillPool(c, s);
    const label = `${LT(s.name, s.display)} (${CHAR_ABBR[s.char]})`;
    const name = rank ? `**${label}**` : label;
    return `| ${name} | ${careerSkills.has(s.name) ? "\u25CF" : ""} | ${rank || ""} | ${dice(p.proficiency, p.ability)} |`;
  }
  const nameOf = (i, inTable) => {
    const known = !i.custom && (i.kind === "weapon" ? ix.weapon.has(i.name) : i.kind === "armour" ? ix.armour.has(i.name) : ix.gear.has(i.name));
    return known ? L(i.name, i.name, inTable) : inTable ? cell(i.name) : i.name;
  };
  const attText = (i, inTable) => i.attachments.map((a) => {
    const mods = Object.entries(a.mods ?? {}).filter(([, n]) => n).map(([t, n]) => `${unlink2(t)}${n > 1 ? ` \xD7${n}` : ""}`);
    const nm = ix.attachment.has(a.name) ? L(a.name, a.name, inTable) : a.name;
    return mods.length ? `${nm} [${mods.join("; ")}]` : nm;
  });
  const oneLine = (x) => x.replace(/\s*\n+\s*/g, " ").trim();
  const tweakText = (i) => (i.tweaks ?? []).map((t) => `${t.source === "Other" ? "Other" : ix.talent.get(t.source)?.display ?? t.source.replace(/ talent$/, "")}: ${TWEAK_LABEL[t.effect]}`);
  const weapons = c.inventory.filter((i) => i.kind === "weapon");
  if (weapons.length) {
    out.push("## Weapons", "");
    out.push("| Weapon | Skill | Damage | Crit | Range | Special | Dice |", "|:--|:--|:-:|:-:|:--|:--|:--|");
    for (const i of weapons) {
      const st = itemStats(i, ix);
      const s = ix.findSkill(st.skill);
      const dmg = st.addsBrawn ? rules.char(c, "brawn") + st.damage : st.damage;
      const p = s ? rules.skillPool(c, s) : null;
      const special = [...st.qualities, ...attText(i, true).map((x) => `+${x}`), ...tweakText(i), ...st.notes.map(unlink2), oneLine(i.notes)].filter(Boolean).join(", ");
      out.push(`| ${nameOf(i, true)}${i.qty > 1 ? ` \xD7${i.qty}` : ""} | ${s ? LT(s.name, s.display) : cell(st.skill)} | ${dmg}${st.addsBrawn ? ` (Br+${st.damage})` : ""} | ${st.crit ?? "\u2014"} | ${cell(st.range)} | ${cell(special)} | ${p ? dice(p.proficiency, p.ability) : ""} |`);
    }
    out.push("");
  }
  const armour = c.inventory.filter((i) => i.kind === "armour");
  const gear = c.inventory.filter((i) => i.kind === "gear");
  if (armour.length || gear.length) {
    out.push("## Armour & gear", "");
    for (const i of armour) {
      const st = itemStats(i, ix);
      const extra = [...st.qualities, ...attText(i, false), ...tweakText(i), ...st.notes.map(unlink2), oneLine(i.notes)].filter(Boolean);
      out.push(`- ${i.equipped ? "**Worn:** " : ""}${nameOf(i, false)} \u2014 soak ${st.soak}, defence ${st.defense}${extra.length ? `; ${extra.join("; ")}` : ""}`);
    }
    for (const i of gear) {
      const extra = [...attText(i, false), ...tweakText(i), oneLine(i.notes)].filter(Boolean);
      out.push(`- ${nameOf(i, false)}${i.qty > 1 ? ` \xD7${i.qty}` : ""}${extra.length ? ` \u2014 ${extra.join("; ")}` : ""}`);
    }
    out.push("");
  }
  const ranks = rules.talentRanks(c);
  if (ranks.size) {
    out.push("## Talents", "");
    for (const [note, r] of [...ranks].sort((a, b) => a[1].label.localeCompare(b[1].label))) {
      const t = ix.talent.get(note);
      const from = [...(c.extraTalents ?? []).filter((x) => x.name === note && x.source).map((x) => x.source), ...(c.upgrades ?? []).filter((u) => u.talents.includes(note)).map((u) => u.name)];
      const head = `- **${t && !t.fromDataset ? L(note, r.label) : r.label}**${r.ranks > 1 || t?.ranked ? ` ${r.ranks}` : ""}${t?.activation ? ` \xB7 *${t.activation}*` : ""}${from.length ? ` \xB7 from ${from.join(", ")}` : ""}`;
      out.push(head);
      if (opt.talentText && t?.description) {
        out.push("");
        for (const para of t.description.split(/\n\s*\n/)) out.push(...para.split("\n").map((l) => `  ${opt.links ? l : unlink2(l)}`), "");
      }
    }
    out.push("");
  }
  if (c.specs.length) {
    out.push("## Specialisations", "");
    for (const e of c.specs) {
      const sp2 = ix.spec.get(e.name);
      const spx = ix.spec.get(e.name);
      out.push(`### ${spx && !spx.fromDataset ? L(e.name) : e.name}${e.cost ? ` (${e.cost} XP)` : " (starting)"}`, "");
      if (!sp2) continue;
      out.push("| XP | | | | |", "|:-:|:--|:--|:--|:--|");
      for (let row = 0; row < 5; row++) {
        const cells = [0, 1, 2, 3].map((col) => {
          const i = row * 4 + col;
          const t = sp2.tree[i];
          const linked = ix.talent.has(t.talent) && !ix.talent.get(t.talent).fromDataset ? LT(t.talent, t.label) : cell(t.label);
          return e.talents.includes(i) ? `\u2705 **${linked}**` : `<span style="opacity:.55">${linked}</span>`;
        });
        out.push(`| ${talentCost(row * 4)} | ${cells.join(" | ")} |`);
      }
      out.push("");
    }
  }
  for (const [kind, title] of [["force", "Force powers"], ["signature", "Signature abilities"], ["other", "Other advancements"]]) {
    const ps = c.purchases.filter((p) => p.kind === kind);
    const trees = kind === "other" ? [] : c.powers.filter((p) => p.kind === kind && p.nodes.length);
    if (!ps.length && !trees.length) continue;
    out.push(`## ${title}`, "");
    const entryOf = (n) => kind === "force" ? ix.forcePower.get(n) : kind === "signature" ? ix.signature.get(n) : void 0;
    const known = (n) => {
      const e = entryOf(n);
      return !!e && !e.fromDataset;
    };
    for (const p of trees) {
      const t = rules.powerTree(p.kind, p.name);
      const bought = (t?.nodes ?? []).filter((n) => p.nodes.includes(nodeId(n))).sort((a, b) => a.row - b.row || a.col - b.col);
      out.push(`### ${known(p.name) ? L(p.name) : p.name} *(${treeCost(t, p.nodes)} XP)*`, "");
      for (const n of bought) {
        out.push(`- **${n.name}** *(${n.cost} XP)*`);
        if (opt.talentText && n.description) out.push("", ...n.description.split("\n").map((l) => `  ${l}`), "");
      }
      out.push("");
    }
    for (const p of ps) out.push(`- **${known(p.name) ? L(p.name) : p.name}**${p.detail ? ` \u2014 ${p.detail}` : ""} *(${p.cost} XP)*`);
    out.push("");
  }
  if (c.upgrades?.length) {
    out.push("## Upgrades", "");
    for (const u of c.upgrades) {
      const bits = [
        ...CHARS.filter((k) => u.chars[k]).map((k) => `${CHAR_NAME[k]} ${u.chars[k] > 0 ? "+" : ""}${u.chars[k]}`),
        ...u.skills.map((sk) => `${L(sk, ix.findSkill(sk)?.display ?? sk)} +1`),
        ...u.talents.map((t) => ix.talent.has(t) && !ix.talent.get(t).fromDataset ? L(t, ix.talent.get(t).display) : t),
        u.notes.replace(/\s*\n+\s*/g, " ").trim()
      ].filter(Boolean);
      out.push(`- **${u.name || "Upgrade"}** *(${u.cost} XP)*${bits.length ? ` \u2014 ${bits.join("; ")}` : ""}`);
    }
    out.push("");
  }
  const story = [];
  for (const o of c.obligations) story.push(`- **Obligation (${o.type}):** ${o.value}${o.notes ? ` \u2014 ${o.notes}` : ""}`);
  for (const o of c.duties) story.push(`- **Duty (${o.type}):** ${o.value}${o.notes ? ` \u2014 ${o.notes}` : ""}`);
  if (c.morality) story.push(`- **Morality:** ${c.morality.value} (${c.morality.strength || "?"} / ${c.morality.weakness || "?"})`);
  for (const m of c.motivations) story.push(`- **${m.kind}:** ${m.name}${m.notes ? ` \u2014 ${m.notes}` : ""}`);
  if (story.length) out.push("## Motivations & obligations", "", ...story, "");
  const sp = rules.species(c);
  if (sp?.abilities || c.speciesNotes) {
    out.push(`## Species abilities (${L(c.species)})`, "");
    if (sp?.abilities) out.push(opt.links ? sp.abilities : unlink2(sp.abilities));
    if (c.speciesNotes) out.push("", c.speciesNotes);
    out.push("");
  }
  const desc = c.description;
  const looks = ["gender", "age", "height", "build", "hair", "eyes"].filter((k) => desc[k]).map((k) => `**${k[0].toUpperCase() + k.slice(1)}:** ${desc[k]}`);
  if (looks.length || desc.features || desc.background) {
    out.push("## Description", "");
    if (looks.length) out.push(looks.join(" \xB7 "), "");
    if (desc.features) out.push(desc.features, "");
    if (desc.background) out.push(desc.background, "");
  }
  out.push("## Experience", "");
  out.push(`| Source | XP |`, `|:--|--:|`);
  out.push(`| Starting (${c.xpStart == null ? "species" : "set"}) | ${c.xpStart ?? sp?.xp ?? 0} |`);
  for (const b of c.xpBonus) out.push(`| ${cell(b.label)} | ${b.amount} |`);
  for (const a of c.xpLog) out.push(`| ${cell([a.date, a.note].filter(Boolean).join(" \u2014 ") || "Award")} | ${a.amount} |`);
  out.push(`| **Total earned** | **${xp.total}** |`, "");
  out.push(`Spent ${xp.spent}: characteristics ${xp.characteristics}, skills ${xp.skills}, specialisations ${xp.specializations}, talents ${xp.talents}${(c.extraTalents ?? []).some((t) => t.cost) ? ` (${(c.extraTalents ?? []).reduce((a, t) => a + t.cost, 0)} outside the trees)` : ""}${xp.force ? `, Force ${xp.force}` : ""}${xp.signature ? `, signature ${xp.signature}` : ""}${xp.upgrades ? `, upgrades ${xp.upgrades}` : ""}${xp.other ? `, other ${xp.other}` : ""}. **Unspent: ${xp.available}.**`, "");
  return out.join("\n");
}

// src/npc.ts
var CHAR_NAME2 = { brawn: "Brawn", agility: "Agility", intellect: "Intellect", cunning: "Cunning", willpower: "Willpower", presence: "Presence" };
function splitTop(s) {
  const out = [];
  let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function nameAndDetails(s) {
  const t = s.trim();
  if (!t.endsWith(")")) return [t, ""];
  let depth = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    if (t[i] === ")") depth++;
    if (t[i] === "(") {
      depth--;
      if (depth === 0) return [t.slice(0, i).trim(), t.slice(i + 1, -1).trim()];
    }
  }
  return [t, ""];
}
var plain = (s) => unlink2(s).replace(/\[\^[^\]]+\]/g, "").replace(/\\([[\]])/g, "$1").replace(/\*\*/g, "").trim();
var sentenceCase = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
function shortText(description, max = 220) {
  const paras = description.split(/\n\s*\n/).filter((p) => p.trim() && !p.split("\n").every((l) => /^\s*(- |#|Source:|```|\[\^)/.test(l) || !l.trim()));
  const para = plain(paras[0] ?? "").replace(/\s+/g, " ");
  if (para.length <= max) return para;
  const cut = para.slice(0, max);
  const stop = cut.lastIndexOf(". ");
  return stop > 60 ? cut.slice(0, stop + 1) : `${cut.replace(/\s+\S*$/, "")}\u2026`;
}
function talentSection(ix, label) {
  const m = /^(.*?)\s*\((Improved|Supreme)\)$/i.exec(label) ?? /^(Improved|Supreme)\s+(.*)$/i.exec(label);
  if (!m) return void 0;
  const [base, tier] = /^(Improved|Supreme)$/i.test(m[1]) ? [m[2], m[1]] : [m[1], m[2]];
  const note = findTalent(ix, base);
  return note ? `${note}#${tier[0].toUpperCase()}${tier.slice(1).toLowerCase()}` : void 0;
}
function findTalent(ix, name) {
  const n = name.trim();
  if (ix.talent.has(n)) return n;
  if (ix.talent.has(`${n} talent`)) return `${n} talent`;
  const lower = n.toLowerCase();
  return ix.c.talents.find((t) => t.display.toLowerCase() === lower || t.name.toLowerCase() === `${lower} talent`)?.name;
}
var ciFind = (list, name) => {
  const l = name.toLowerCase().replace(/^built-in\s+/, "");
  return list.find((x) => x.name.toLowerCase() === l);
};
function itemFromText(entry, ix) {
  const [rawName, rawDetails] = nameAndDetails(plain(entry));
  const name = sentenceCase(rawName.replace(/\.$/, ""));
  const details = rawDetails;
  const base = { qty: 1, equipped: true, attachments: [], notes: "" };
  const w = ciFind(ix.c.weapons, name);
  if (w) return { ...base, kind: "weapon", name: w.name };
  const a = ciFind(ix.c.armour, name);
  if (a) return { ...base, kind: "armour", name: a.name };
  const g = ciFind(ix.c.gear, name);
  if (g) return { ...base, kind: "gear", name: g.name, equipped: true };
  const dmg = /Damage\s*\+?(\d+)/i.exec(details);
  if (dmg) {
    const parts = details.split(";").map((p) => p.trim());
    const range = /Range\s*\[?([A-Za-z]+)\]?/i.exec(details)?.[1] ?? "Engaged";
    const crit = /Crit(?:ical)?\s*(\d+)/i.exec(details);
    const special = parts.filter((p) => !/^(Damage|Crit|Range)/i.test(p) && p !== parts[0]).join(", ");
    return {
      ...base,
      kind: "weapon",
      custom: true,
      name,
      stats: { skill: parts[0] ?? "", damage: Number(dmg[1]), addsBrawn: /Damage\s*\+/i.test(details), crit: crit ? Number(crit[1]) : void 0, range, special, encumbrance: 0, hardPoints: 0 }
    };
  }
  const soak = /\+(\d+)\s*soak/i.exec(details), def = /\+(\d+)\s*defen[cs]e/i.exec(details);
  if (soak || def) {
    const rest = details.split(",").map((x) => x.trim()).filter((x) => x && !/^\+\d+\s*(soak|defen[cs]e)$/i.test(x)).join(", ");
    return { ...base, kind: "armour", custom: true, name, notes: rest, stats: { soak: Number(soak?.[1] ?? 0), defense: Number(def?.[1] ?? 0), encumbrance: 0, hardPoints: 0 } };
  }
  return { ...base, kind: "gear", custom: true, name, notes: details, stats: { encumbrance: 0 } };
}
function bodyLine(body, label) {
  const m = new RegExp(`^\\*\\*${label.source}:\\*\\*\\s*(.*)$`, "mi").exec(body);
  return m ? m[1].replace(/\\$/, "").replace(/\.$/, "").trim() : "";
}
function npcFromAdversary(src, ix) {
  const fm = src.fm;
  const type = ADVERSARY_TYPES.find((t) => t.toLowerCase() === (typeof fm.adversary_type === "string" ? fm.adversary_type : "").toLowerCase()) ?? "Rival";
  const c = newNpc(src.name, type);
  const n = c.npc;
  n.template = src.path.replace(/\.md$/, "");
  for (const k of CHARS) if (typeof fm[k] === "number") n.chars[k] = fm[k];
  const num2 = (k) => typeof fm[k] === "number" ? fm[k] : null;
  n.soak = num2("soak");
  n.wounds = num2("wound_threshold");
  n.strain = type === "Nemesis" ? num2("strain_threshold") : null;
  n.defMelee = num2("melee_defense");
  n.defRanged = num2("ranged_defense");
  const list = (k) => Array.isArray(fm[k]) ? fm[k].map(String) : [];
  const notes = [];
  for (const s of list("skills")) {
    const m = /^(.*?)\s+(\d+)$/.exec(s.trim());
    const skill = ix.findSkill(m ? m[1] : s);
    if (skill) n.skills[skill.name] = m ? Number(m[2]) : 0;
    else notes.push(`Skill "${s}" isn't in the vault.`);
  }
  const talentText = /* @__PURE__ */ new Map();
  for (const e of splitTop(bodyLine(src.body, /Talents/))) {
    const [head, text] = nameAndDetails(plain(e));
    talentText.set(head.replace(/\s+\d+$/, "").toLowerCase(), text);
  }
  for (const t of list("talents")) {
    const m = /^(.*?)\s+(\d+)$/.exec(t.trim());
    const label = m ? m[1] : t.trim();
    const note = findTalent(ix, label);
    const link = note ? void 0 : talentSection(ix, label);
    n.talents.push({ name: note ?? label, ranks: m ? Number(m[2]) : 1, text: talentText.get(label.toLowerCase()) || void 0, ...link ? { link } : {} });
  }
  const abilityText = /* @__PURE__ */ new Map();
  for (const e of splitTop(bodyLine(src.body, /Abilities/))) {
    const [head, text] = nameAndDetails(plain(e));
    abilityText.set(head.toLowerCase(), text);
  }
  const abilities = list("abilities").length ? list("abilities") : [...abilityText.keys()].map(sentenceCase);
  for (const a of abilities) n.abilities.push({ name: a, text: abilityText.get(a.toLowerCase()) ?? "" });
  const eq = splitTop(bodyLine(src.body, /Equipment/));
  for (const e of eq.length ? eq : list("equipment")) c.inventory.push(itemFromText(e, ix));
  if (notes.length) c.speciesNotes = notes.join(" ");
  return c;
}
function npcFromCharacter(pc, rules, type = "Nemesis") {
  const c = newNpc(pc.name, type);
  const n = c.npc;
  const d = rules.derived(pc);
  for (const k of CHARS) n.chars[k] = rules.char(pc, k);
  for (const s of rules.ix.c.skills) {
    const r = rules.skillRank(pc, s.name);
    if (r) n.skills[s.name] = r;
  }
  for (const [note, t] of rules.talentRanks(pc)) n.talents.push({ name: note, ranks: t.ranks });
  n.wounds = d.wounds;
  n.strain = d.strain;
  n.soak = d.soak;
  n.defMelee = d.defMelee;
  n.defRanged = d.defRanged;
  c.species = pc.species;
  c.forceRatingBase = d.forceRating - rules.ranksOf(pc, "Force Rating talent");
  c.inventory = structuredClone(pc.inventory);
  c.credits = pc.credits;
  c.description = { ...pc.description };
  c.motivations = structuredClone(pc.motivations);
  return c;
}
function npcFrontmatter(c, rules) {
  if (!isNpc(c)) return [];
  const q = (s) => JSON.stringify(s);
  const n = c.npc, d = rules.derived(c);
  const arr = (k, xs) => xs.length ? [`${k}:`, ...xs.map((x) => `  - ${q(x)}`)] : [`${k}: []`];
  const skill = (s) => rules.ix.findSkill(s)?.display ?? s;
  return [
    `adversary_type: ${q(n.type)}`,
    `species: ${q(c.species ? `[[${c.species}]]` : "")}`,
    ...CHARS.map((k) => `${k}: ${rules.char(c, k)}`),
    `soak: ${d.soak}`,
    `wound_threshold: ${d.wounds}`,
    ...n.type === "Nemesis" ? [`strain_threshold: ${d.strain}`] : [],
    `melee_defense: ${d.defMelee}`,
    `ranged_defense: ${d.defRanged}`,
    ...arr("skills", Object.entries(n.skills).map(([s, r]) => n.type === "Minion" ? skill(s) : `${skill(s)} ${r}`)),
    ...arr("talents", n.talents.map((t) => `${rules.ix.talent.get(t.name)?.display ?? t.name.replace(/ talent$/, "")}${t.ranks > 1 || rules.ix.talent.get(t.name)?.ranked ? ` ${t.ranks}` : ""}`)),
    ...arr("abilities", n.abilities.map((a) => a.name)),
    ...arr("equipment", c.inventory.map((i) => i.name))
  ];
}
var NPC_MANAGED = ["adversary_type", "species", ...CHARS, "soak", "wound_threshold", "strain_threshold", "melee_defense", "ranged_defense", "skills", "talents", "abilities", "equipment"];
function renderNpcSheet(c, rules, opt) {
  if (!isNpc(c)) return "";
  const ix = rules.ix, n = c.npc;
  const L = (target, label = target, inTable = false) => opt.links ? `[[${target}${label !== target ? (inTable ? "\\|" : "|") + label : ""}]]` : label;
  const d = rules.derived(c);
  const out = [];
  const minion = n.type === "Minion";
  const id = [
    `**${n.type}**`,
    c.species ? ix.species.has(c.species) ? L(c.species) : c.species : "",
    minion ? `group of ${n.groupSize}` : "",
    n.template ? `based on ${opt.links && !n.template.startsWith("Star Wars Adversaries:") ? `[[${n.template}|${n.template.split("/").pop()}]]` : n.template.split("/").pop()}` : ""
  ].filter(Boolean);
  out.push(...portraitMd(c));
  out.push(`> [!abstract] ${id.join(" \xB7 ")}`, "");
  out.push(`| ${CHARS.map((k) => L(CHAR_NAME2[k], CHAR_NAME2[k], true)).join(" | ")} |`, `|${CHARS.map(() => ":-:").join("|")}|`);
  out.push(`| ${CHARS.map((k) => `**${rules.char(c, k)}**`).join(" | ")} |`, "");
  const statHead = ["Soak", minion ? "Wounds (each)" : "Wound threshold", ...n.type === "Nemesis" ? ["Strain threshold"] : [], "Defence (M / R)", ...d.forceRating ? ["Force rating"] : []];
  const statVals = [d.soak, minion ? `${d.wounds} (group ${d.wounds * n.groupSize})` : d.wounds, ...n.type === "Nemesis" ? [d.strain] : [], `${d.defMelee} / ${d.defRanged}`, ...d.forceRating ? [d.forceRating] : []];
  out.push(`| ${statHead.join(" | ")} |`, `|${statHead.map(() => ":-:").join("|")}|`, `| ${statVals.join(" | ")} |`, "");
  const cell2 = (x) => x.replace(/\|/g, "\\|").replace(/\n+/g, " ");
  const LT = (target, label = target) => L(target, label, true);
  const skills = Object.keys(n.skills).map((name) => ix.findSkill(name)).filter((s) => !!s).sort((a, b) => a.display.localeCompare(b.display));
  out.push(minion ? `### Skills (group of ${n.groupSize})` : "### Skills", "");
  if (!skills.length) out.push("None.", "");
  else {
    if (minion) out.push(`Group skills roll at rank ${Math.min(5, n.groupSize - 1)}; each minion lost lowers it by 1.`, "");
    const cellsOf = (sk) => {
      const p = rules.skillPool(c, sk);
      return [`${LT(sk.name, sk.display)} (${CHAR_ABBR[sk.char]})`, String(rules.skillRank(c, sk.name)), dice(p.proficiency, p.ability)];
    };
    const pairs2 = skills.length > 6;
    out.push(pairs2 ? "| Skill | Rank | Dice | Skill | Rank | Dice |" : "| Skill | Rank | Dice |", pairs2 ? "|:--|:-:|:--|:--|:-:|:--|" : "|:--|:-:|:--|");
    const half = Math.ceil(skills.length / 2);
    if (pairs2) for (let i = 0; i < half; i++) out.push(`| ${[...cellsOf(skills[i]), ...skills[i + half] ? cellsOf(skills[i + half]) : ["", "", ""]].join(" | ")} |`);
    else for (const sk of skills) out.push(`| ${cellsOf(sk).join(" | ")} |`);
    out.push("");
  }
  if (n.talents.length) {
    out.push("### Talents", "");
    for (const t of n.talents) {
      const tal = ix.talent.get(t.name);
      const label = tal?.display ?? t.name.replace(/ talent$/, "");
      const head = `**${tal && !tal.fromDataset ? L(t.name, label) : t.link ? L(t.link, label) : label}${t.ranks > 1 || tal?.ranked ? ` ${t.ranks}` : ""}**`;
      const text = t.text || (opt.talentText && tal?.description ? shortText(tal.description) : "");
      out.push(`- ${head}${text ? ` \u2014 ${sentenceCase(text)}` : ""}`);
    }
    out.push("");
  }
  if (n.abilities.length) {
    out.push("### Abilities", "");
    for (const a of n.abilities) out.push(`- **${a.name}**${a.text ? ` \u2014 ${sentenceCase(a.text)}` : ""}`);
    out.push("");
  }
  const known = (i) => !i.custom && (i.kind === "weapon" ? ix.weapon.has(i.name) : i.kind === "armour" ? ix.armour.has(i.name) : ix.gear.has(i.name));
  const extrasOf = (i, inTable) => [...i.attachments.map((a) => ix.attachment.has(a.name) ? L(a.name, a.name, inTable) : a.name), ...(i.tweaks ?? []).map((t) => TWEAK_LABEL[t.effect]), i.notes.replace(/\s*\n+\s*/g, " ").trim()].filter(Boolean);
  const weapons = c.inventory.filter((i) => i.kind === "weapon");
  if (weapons.length) {
    out.push("### Weapons", "", "| Weapon | Skill | Damage | Crit | Range | Qualities | Dice |", "|:--|:--|:-:|:-:|:--|:--|:--|");
    for (const i of weapons) {
      const st = itemStats(i, ix);
      const sk = ix.findSkill(st.skill);
      const dmg = st.addsBrawn ? rules.char(c, "brawn") + st.damage : st.damage;
      const p = sk ? rules.skillPool(c, sk) : null;
      const name = `${known(i) ? LT(i.name) : cell2(i.name)}${i.qty > 1 ? ` \xD7${i.qty}` : ""}`;
      out.push(`| ${name} | ${sk ? LT(sk.name, sk.display) : cell2(st.skill)} | ${dmg} | ${st.crit ?? "\u2014"} | ${cell2(st.range)} | ${cell2([...st.qualities, ...st.notes.map(unlink2), ...extrasOf(i, true)].join(", "))} | ${p ? dice(p.proficiency, p.ability) : ""} |`);
    }
    out.push("");
  }
  const rest = c.inventory.filter((i) => i.kind !== "weapon");
  if (rest.length) {
    out.push("### Armour & gear", "");
    for (const i of rest) {
      const st = itemStats(i, ix);
      const name = `**${known(i) ? L(i.name) : i.name}**${i.qty > 1 ? ` \xD7${i.qty}` : ""}`;
      const bits = [...i.kind === "armour" ? [`+${st.soak} soak, +${st.defense} defence`] : [], ...extrasOf(i, false)];
      out.push(`- ${name}${bits.length ? ` \u2014 ${bits.join("; ")}` : ""}`);
    }
    out.push("");
  }
  if (n.tactics) out.push("## Tactics", "", n.tactics, "");
  for (const m of c.motivations) out.push(`- **${m.kind}:** ${m.name}${m.notes ? ` \u2014 ${m.notes}` : ""}`);
  if (c.motivations.length) out.push("");
  const sp = rules.species(c);
  if (sp?.abilities && opt.talentText) out.push(`## Species abilities (${L(c.species)})`, "", opt.links ? sp.abilities : unlink2(sp.abilities), "");
  const desc = c.description;
  const looks = ["gender", "age", "height", "build", "hair", "eyes"].filter((k) => desc[k]).map((k) => `**${k[0].toUpperCase() + k.slice(1)}:** ${desc[k]}`);
  if (looks.length || desc.features || desc.background) {
    out.push("## Description", "");
    if (looks.length) out.push(looks.join(" \xB7 "), "");
    if (desc.features) out.push(desc.features, "");
    if (desc.background) out.push(desc.background, "");
  }
  return out.join("\n");
}

// src/swa.ts
function repairParens(s) {
  let out = "", depth = 0, lastComma = -1;
  for (const ch of s) {
    if (ch === "(") {
      if (depth > 0 && lastComma >= 0) {
        out = `${out.slice(0, lastComma)})${out.slice(lastComma)}`;
        depth--;
      }
      depth++;
      lastComma = -1;
    } else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth > 0) lastComma = out.length;
    out += ch;
  }
  return depth > 0 ? out + ")".repeat(depth) : out;
}
var CAP = { brawn: "Brawn", agility: "Agility", intellect: "Intellect", cunning: "Cunning", willpower: "Willpower", presence: "Presence" };
var swaText = (s) => s.replace(/(?::[a-z0-9-]+:)+/g, (run) => {
  const words = (run.match(/[a-z0-9-]+/g) ?? []).map((w) => w.replace(/-/g, " "));
  const groups = [];
  for (const w of words) {
    const last = groups[groups.length - 1];
    if (last?.[0] === w) last[1]++;
    else groups.push([w, 1]);
  }
  return groups.map(([w, k]) => `${k > 1 ? `${k} ` : ""}*${w}*`).join(", ");
});
var fromSwaSkill = (s) => s.replace(/^(.*?):\s*(.+)$/, "$1 ($2)");
var toSwaSkill = (s) => s.replace(/^(.*?)\s*\((.+)\)$/, "$1: $2");
function edits(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return d[b.length];
}
var CHAR_WORD = /\s*\((Brawn|Agility|Intellect|Cunning|Willpower|Presence)\)$/i;
var ALIAS2 = { negotiate: "Negotiation", "pilot: space": "Piloting: Space", "pilot: planetary": "Piloting: Planetary", surveillance: "Perception" };
function findSwaSkill(ix, raw) {
  const base = raw.replace(CHAR_WORD, "").trim();
  const name = ALIAS2[base.toLowerCase()] ?? base;
  const hit = ix.findSkill(fromSwaSkill(name));
  if (hit) return hit;
  const norm2 = (x) => x.toLowerCase().replace(/[^a-z]+/g, "");
  const want = norm2(fromSwaSkill(name).replace(/^knowledge \((.*)\)$/i, "$1"));
  let best = null;
  for (const s of ix.c.skills) {
    const dist = Math.min(edits(want, norm2(s.display)), edits(want, norm2(s.display.replace(/^knowledge \((.*)\)$/i, "$1"))));
    if (dist <= 2 && (!best || dist < best.d)) best = { s, d: dist };
  }
  return best?.s;
}
function isSwaList(x) {
  return Array.isArray(x) && x.length > 0 && x.every((a) => !!a && typeof a === "object" && "name" in a && "characteristics" in a);
}
function npcFromSwa(a, ix) {
  const type = ADVERSARY_TYPES.find((t) => t.toLowerCase() === String(a.type).toLowerCase()) ?? "Rival";
  const c = newNpc(a.name, type);
  const n = c.npc;
  const notes = [];
  for (const k of CHARS) {
    const v = a.characteristics?.[CAP[k]];
    if (typeof v === "number") n.chars[k] = v;
  }
  const d = a.derived ?? {};
  n.soak = d.soak ?? null;
  n.wounds = d.wounds ?? null;
  n.strain = type === "Nemesis" ? d.strain ?? null : null;
  n.defMelee = d.defence?.[0] ?? null;
  n.defRanged = d.defence?.[1] ?? null;
  const skills = Array.isArray(a.skills) ? a.skills.map((s) => [s, 0]) : Object.entries(a.skills ?? {});
  for (const [s, r] of skills) {
    const sk = findSwaSkill(ix, s);
    if (sk) n.skills[sk.name] = r;
    else notes.push(`Skill "${s}" isn't in the vault.`);
  }
  for (const raw of a.talents ?? []) {
    const t = typeof raw === "string" ? raw : raw.name;
    const m = /^(.*?)\s+(\d+)$/.exec(t.trim());
    const label = (m ? m[1] : t).trim();
    const note = findTalent(ix, label);
    const link = note ? void 0 : talentSection(ix, label);
    n.talents.push({ name: note ?? label, ranks: m ? Number(m[2]) : 1, ...link ? { link } : {}, ...typeof raw === "string" ? {} : { text: swaText(raw.description ?? "") } });
  }
  for (const ab of a.abilities ?? []) n.abilities.push(typeof ab === "string" ? { name: ab, text: "" } : { name: ab.name, text: swaText(ab.description ?? "") });
  for (const w of a.weapons ?? []) {
    if (typeof w === "string") {
      c.inventory.push(itemFromText(w, ix));
      continue;
    }
    const vault = ix.c.weapons.find((x) => x.name.toLowerCase() === w.name.toLowerCase());
    if (vault) {
      c.inventory.push({ kind: "weapon", name: vault.name, qty: 1, equipped: true, attachments: [], notes: w.notes ?? "" });
      continue;
    }
    c.inventory.push({
      kind: "weapon",
      custom: true,
      name: w.name,
      qty: 1,
      equipped: true,
      attachments: [],
      notes: w.notes ? swaText(w.notes) : "",
      stats: {
        skill: w.skill ? fromSwaSkill(w.skill) : "",
        damage: w["plus-damage"] ?? w.damage ?? 0,
        addsBrawn: w["plus-damage"] != null,
        crit: w.critical,
        range: w.range ?? "Engaged",
        special: (w.qualities ?? []).join(", "),
        encumbrance: 0,
        hardPoints: 0
      }
    });
  }
  for (const g of splitTop(repairParens(swaText(a.gear ?? "")))) c.inventory.push(itemFromText(g, ix));
  const tags = (a.tags ?? []).filter((t) => !t.startsWith("source:"));
  const species = tags.find((t) => t.startsWith("species:"))?.slice(8);
  if (species && ix.species.has(species)) c.species = species;
  n.tactics = [a.description, a.notes].filter(Boolean).map((s) => swaText(s)).join("\n\n");
  n.template = `Star Wars Adversaries: ${a.name}`;
  return { character: c, notes };
}
function npcToSwa(c, rules) {
  if (!isNpc(c)) throw new Error(`${c.name} isn't an NPC.`);
  const n = c.npc, ix = rules.ix, d = rules.derived(c);
  const disp = (s) => toSwaSkill(ix.findSkill(s)?.display ?? s);
  const weapons = c.inventory.filter((i) => i.kind === "weapon").map((i) => {
    const st = itemStats(i, ix);
    const w = { name: i.name, skill: toSwaSkill(ix.findSkill(st.skill)?.display ?? st.skill), range: st.range, qualities: st.qualities };
    if (st.addsBrawn) w["plus-damage"] = st.damage;
    else w.damage = st.damage;
    if (st.crit != null) w.critical = st.crit;
    if (i.notes) w.notes = i.notes;
    return w;
  });
  const gear = c.inventory.filter((i) => i.kind !== "weapon").map((i) => {
    if (i.kind !== "armour") return i.qty > 1 ? `${i.name} \xD7${i.qty}` : i.name;
    const st = itemStats(i, ix);
    const parts = [st.soak ? `+${st.soak} Soak` : "", st.defense ? `+${st.defense} Defence` : ""].filter(Boolean);
    return parts.length ? `${i.name} (${parts.join(", ")})` : i.name;
  });
  const out = {
    name: c.name,
    type: n.type,
    characteristics: Object.fromEntries(CHARS.map((k) => [CAP[k], rules.char(c, k)])),
    derived: { soak: d.soak, wounds: d.wounds, ...n.type === "Nemesis" ? { strain: d.strain } : {}, defence: [d.defMelee, d.defRanged] },
    skills: n.type === "Minion" ? Object.keys(n.skills).map(disp) : Object.fromEntries(Object.entries(n.skills).map(([s, r]) => [disp(s), r])),
    talents: n.talents.map((t) => t.text && !ix.talent.has(t.name) ? { name: t.name, description: t.text } : `${ix.talent.get(t.name)?.display ?? t.name.replace(/ talent$/, "")}${t.ranks > 1 || ix.talent.get(t.name)?.ranked ? ` ${t.ranks}` : ""}`),
    abilities: n.abilities.map((a) => a.text ? { name: a.name, description: a.text } : a.name),
    weapons,
    gear: gear.join(", "),
    tags: ["source:Luck of the Droid", ...c.species ? [`species:${c.species}`] : []]
  };
  if (n.tactics) out.notes = n.tactics;
  return out;
}

// src/upgrades.ts
var CHAR_WORD2 = { brawn: "brawn", agility: "agility", intellect: "intellect", cunning: "cunning", willpower: "willpower", presence: "presence" };
var titleCase = (s) => s.toLowerCase().replace(/\b[a-z]/g, (m) => m.toUpperCase());
function parseUpgradeNote(text, ix, source) {
  const out = [];
  const parts = text.split(/^###\s+/m).slice(1);
  for (const part of parts) {
    const name = titleCase(part.split("\n")[0].trim());
    const mods = /\*\*Modifiers:\*\*\s*([^\n]*)/.exec(part)?.[1].replace(/\\\s*$/, "").trim();
    const cost = /\*\*XP (?:Cost|Change):\*\*\s*(?:Gain\s+)?(-?\d+)/i.exec(part);
    if (!mods || !cost) continue;
    const u = { name, cost: /Gain/i.test(cost[0]) ? -Number(cost[1]) : Number(cost[1]), chars: {}, skills: [], talents: [], notes: "" };
    let rest = mods;
    for (const m of mods.matchAll(/\b(Brawn|Agility|Intellect|Cunning|Willpower|Presence)\s*\+(\d)/gi)) {
      const k = CHAR_WORD2[m[1].toLowerCase()];
      u.chars[k] = (u.chars[k] ?? 0) + Number(m[2]);
      rest = rest.replace(m[0], "");
    }
    for (const m of mods.matchAll(/\b(?:\d+\s+)?ranks?\s+(?:each\s+)?in\s+([^.]*)\.?/gi)) {
      const names = [...m[1].matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((x) => x[1]);
      const plain2 = names.length ? names : m[1].split(/,\s*(?:and\s+)?|\s+and\s+/).map((x) => x.trim()).filter(Boolean);
      let all = true;
      for (const n of plain2) {
        const sk = ix.findSkill(n);
        if (sk) {
          u.skills.push(sk.name);
          continue;
        }
        const t = ix.talent.has(n) ? n : findTalent(ix, n.replace(/ talent$/i, ""));
        if (t) u.talents.push(t);
        else all = false;
      }
      if (all) rest = rest.replace(m[0], "");
    }
    u.notes = rest.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/\s*\.\s*\./g, ".").replace(/^[\s.;,]+|[\s;,]+$/g, "").trim();
    out.push({ source, upgrade: u });
  }
  return out;
}

// src/store.ts
var SHEET_START = "```swrpg-edit\nswrpg-sheet:start \u2014 generated by Luck of the Droid. Edits between this bar and the end marker are overwritten.\n```";
var SHEET_END = "```swrpg-end\nswrpg-sheet:end \u2014 your own notes can go below this line.\n```";
var DATA_BLOCK = (json) => `\`\`\`swrpg-data
${json}
\`\`\`
`;
var DATA_RE = /```swrpg-data\n([\s\S]*?)\n```\n?|%%\s*swrpg-character\s*\n```json\n([\s\S]*?)\n```\s*\n%%\n?/;
var SHEET_RE = /(?:```swrpg-edit\nswrpg-sheet:start[^\n]*\n```|<!-- swrpg-sheet:start[^>]*-->|%% swrpg-sheet:start[^\n]*%%)\n([\s\S]*?)(?:```swrpg-end\n[^\n]*\n```|<!-- swrpg-sheet:end -->|%% swrpg-sheet:end %%)\n?/;
var FM_RE2 = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
var MANAGED = /* @__PURE__ */ new Set(["swrpg-character", "swrpg-npc", "portrait", "player", "species", "career", "specializations", "tags"]);
var MANAGED_NPC = /* @__PURE__ */ new Set([...MANAGED, ...NPC_MANAGED]);
function isCharacterNote(text) {
  return DATA_RE.test(text);
}
function portraitFromFrontmatter(text) {
  const fm = FM_RE2.exec(text)?.[1];
  const line = fm ? /^portrait:[ \t]*(.*)$/m.exec(fm) : null;
  if (!line) return void 0;
  let v = line[1].trim().replace(/^["']|["']$/g, "").trim();
  v = v.replace(/^!?\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/, "$1").replace(/^!?\[[^\]]*\]\(([^)]+)\)$/, "$1");
  return v;
}
function portraitChanged(text) {
  const fp = portraitFromFrontmatter(text);
  if (fp === void 0) return false;
  const m = DATA_RE.exec(text);
  if (!m) return false;
  try {
    return (JSON.parse(m[1] ?? m[2]).portrait ?? "") !== fp;
  } catch {
    return false;
  }
}
function readCharacter(text) {
  const m = DATA_RE.exec(text);
  if (!m) return null;
  let c;
  try {
    c = normalise(JSON.parse(m[1] ?? m[2]));
  } catch {
    return null;
  }
  const fp = portraitFromFrontmatter(text);
  if (fp !== void 0) c.portrait = fp || void 0;
  return c;
}
function hashText(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
function sheetEdited(text) {
  const c = readCharacter(text);
  const m = SHEET_RE.exec(text);
  if (!c?.sheetHash || !m) return false;
  return hashText(m[1].trim()) !== c.sheetHash;
}
function userFrontmatter(previous, managed = MANAGED) {
  const m = FM_RE2.exec(previous);
  if (!m) return [];
  const entries = [];
  for (const line of m[1].split(/\r?\n/)) {
    if (/^[^\s#-][^:]*:/.test(line)) entries.push([line]);
    else if (entries.length) entries[entries.length - 1].push(line);
  }
  return entries.filter((e) => !managed.has(e[0].split(":")[0].trim())).map((e) => e.join("\n"));
}
function frontmatter(c, keep, npcLines) {
  const q = (s) => JSON.stringify(s);
  const portrait = c.portrait ? [`portrait: ${q(/^https?:\/\//i.test(c.portrait) ? c.portrait : `[[${c.portrait}]]`)}`] : [];
  if (isNpc(c)) return ["---", "swrpg-character: true", "swrpg-npc: true", ...portrait, ...npcLines, "tags:", "  - swrpg/npc", ...keep, "---", ""].join("\n");
  return [
    "---",
    `swrpg-character: true`,
    ...portrait,
    `player: ${q(c.player)}`,
    `species: ${q(c.species ? `[[${c.species}]]` : "")}`,
    `career: ${q(c.career)}`,
    `specializations:`,
    ...c.specs.map((s) => `  - ${q(`[[${s.name}]]`)}`),
    `tags:`,
    `  - swrpg/character`,
    ...keep,
    "---",
    ""
  ].join("\n");
}
function writeCharacter(c, sheet, previous = "", npcLines = []) {
  const inner = `
${sheet.trim()}
`;
  c.sheetHash = hashText(inner.trim());
  const data = DATA_BLOCK(JSON.stringify(c, null, 1));
  const block = `${SHEET_START}
${inner}
${SHEET_END}
`;
  if (!previous || !isCharacterNote(previous)) return `${frontmatter(c, [], npcLines)}${block}
${data}`;
  let rest = previous.replace(FM_RE2, "").replace(DATA_RE, "");
  rest = SHEET_RE.test(rest) ? rest.replace(SHEET_RE, () => block) : block + rest;
  return `${frontmatter(c, userFrontmatter(previous, isNpc(c) ? MANAGED_NPC : MANAGED), npcLines)}${rest.trimEnd()}

${data}`;
}

// src/view.ts
var import_obsidian = require("obsidian");
var VIEW_TYPE = "swrpg-character";
var TABS = [
  ["basics", "Basics"],
  ["skills", "Characteristics & skills"],
  ["talents", "Talents"],
  ["force", "Force & other XP"],
  ["gear", "Gear"],
  ["story", "Story"],
  ["xp", "XP"]
];
var NPC_TABS = [["profile", "Profile"], ["npcskills", "Skills"], ["npctalents", "Talents & abilities"], ["gear", "Gear"], ["npcnotes", "Tactics & notes"]];
var CHAR_NAME3 = { brawn: "Brawn", agility: "Agility", intellect: "Intellect", cunning: "Cunning", willpower: "Willpower", presence: "Presence" };
var Picker = class extends import_obsidian.FuzzySuggestModal {
  constructor(view, items, label, chosen, placeholder) {
    super(view.app);
    this.items = items;
    this.label = label;
    this.chosen = chosen;
    this.setPlaceholder(placeholder);
    this.limit = Math.max(100, items.length);
  }
  items;
  label;
  chosen;
  getItems() {
    return this.items;
  }
  getItemText(t) {
    return this.label(t);
  }
  onChooseItem(t) {
    this.chosen(t);
  }
};
var CharacterView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  plugin;
  file = null;
  c = null;
  rules = null;
  tab = "basics";
  save = (0, import_obsidian.debounce)(() => void this.flush(), 700, true);
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return this.c ? `\u2694 ${this.c.name}` : "SWRPG character";
  }
  getIcon() {
    return "swords";
  }
  getState() {
    return { file: this.file?.path ?? null };
  }
  async setState(state, result) {
    if (state?.file) await this.loadFile(state.file);
    await super.setState(state, result);
  }
  async loadFile(path) {
    const f = this.app.vault.getFileByPath(path);
    if (!f) {
      this.contentEl.setText(`Character note not found: ${path}`);
      return;
    }
    this.file = f;
    this.c = readCharacter(await this.app.vault.read(f));
    this.dirty = false;
    this.rules = await this.plugin.rules();
    this.render();
  }
  async onOpen() {
    this.registerEvent(this.app.vault.on("modify", async (f) => {
      if (!this.file || f.path !== this.file.path) return;
      const text = await this.app.vault.read(this.file);
      if (text === this.plugin.lastWritten.get(f.path)) return;
      const fresh = readCharacter(text);
      if (!fresh || JSON.stringify(fresh) === JSON.stringify(this.c)) return;
      if (this.dirty) {
        new import_obsidian.Notice(`${this.file.basename} changed on disk while you had unsaved edits here; your edits will be saved over it.`);
        return;
      }
      this.c = fresh;
      this.render();
    }));
    this.registerEvent(this.app.vault.on("rename", (f) => {
      if (this.file && f === this.file) this.leaf.updateHeader?.();
    }));
  }
  async onClose() {
    await this.flush();
  }
  /** Only saves when something was changed here — closing a view never rewrites the note. */
  async flush() {
    if (!this.file || !this.c || !this.dirty) return;
    const saved = await this.plugin.saveCharacter(this.file, this.c);
    this.unsaved = !saved;
    if (saved) this.dirty = false;
    else this.render();
  }
  unsaved = false;
  dirty = false;
  /** Call after every edit: re-render and queue a save. */
  changed() {
    this.dirty = true;
    this.render();
    this.save();
  }
  confirm(text) {
    return new Promise((resolve) => {
      const m = new import_obsidian.Modal(this.app);
      let done = false;
      const finish = (v) => {
        if (!done) {
          done = true;
          resolve(v);
        }
        m.close();
      };
      m.contentEl.createEl("p", { text });
      new import_obsidian.Setting(m.contentEl).addButton((b) => destructive(b.setButtonText("Remove")).onClick(() => finish(true))).addButton((b) => b.setButtonText("Cancel").onClick(() => finish(false)));
      m.onClose = () => {
        if (!done) {
          done = true;
          resolve(false);
        }
      };
      m.open();
    });
  }
  // ---------- small widgets ----------
  link(parent, note, label = note) {
    if (!this.plugin.linksOn()) return parent.createSpan({ text: label });
    const a = parent.createEl("a", { text: label, cls: "internal-link", href: note });
    a.addEventListener("click", (e) => {
      e.preventDefault();
      void this.app.workspace.openLinkText(note, this.file?.path ?? "", import_obsidian.Keymap.isModEvent(e) || "tab");
    });
    a.addEventListener("mouseover", (event) => this.app.workspace.trigger("hover-link", { event, source: VIEW_TYPE, hoverParent: this, targetEl: a, linktext: note, sourcePath: this.file?.path ?? "" }));
    return a;
  }
  stepper(parent, value, set2, min = 0, max = 99) {
    const w = parent.createDiv({ cls: "swrpg-stepper" });
    const minus = w.createEl("button", { text: "\u2212" });
    w.createSpan({ text: String(value), cls: "swrpg-stepper-value" });
    const plus = w.createEl("button", { text: "+" });
    minus.disabled = value <= min;
    plus.disabled = value >= max;
    minus.onclick = () => {
      set2(value - 1);
      this.changed();
    };
    plus.onclick = () => {
      set2(value + 1);
      this.changed();
    };
    return w;
  }
  num(parent, value, set2, cls = "swrpg-num") {
    const i = parent.createEl("input", { type: "number", cls, value: String(value) });
    i.onchange = () => {
      set2(Number(i.value) || 0);
      this.changed();
    };
    return i;
  }
  text(parent, value, set2, placeholder = "", area = false) {
    const i = area ? parent.createEl("textarea", { cls: "swrpg-text" }) : parent.createEl("input", { type: "text", cls: "swrpg-text" });
    i.value = value;
    i.placeholder = placeholder;
    i.onchange = () => {
      set2(i.value);
      this.changed();
    };
    return i;
  }
  button(parent, label, run, cls = "") {
    const b = parent.createEl("button", { text: label, cls });
    b.onclick = run;
    return b;
  }
  field(parent, label) {
    const f = parent.createDiv({ cls: "swrpg-field" });
    f.createEl("label", { text: label });
    return f;
  }
  md(parent, markdown) {
    const el = parent.createDiv({ cls: "swrpg-md" });
    void import_obsidian.MarkdownRenderer.render(this.app, markdown, el, this.file?.path ?? "", this);
    return el;
  }
  pick(items, label, chosen, placeholder) {
    new Picker(this, items, label, (t) => {
      chosen(t);
      this.changed();
    }, placeholder).open();
  }
  // ---------- render ----------
  render() {
    const root = this.contentEl;
    const scroll = root.scrollTop;
    root.empty();
    root.addClass("swrpg");
    const c = this.c, r = this.rules;
    if (!c || !r) {
      root.setText(this.file ? "This note has no SWRPG character data." : "Loading\u2026");
      return;
    }
    const xp = r.xpBreakdown(c), d = r.derived(c);
    const head = root.createDiv({ cls: "swrpg-head" });
    const name = head.createEl("input", { type: "text", cls: "swrpg-name", value: c.name });
    name.onchange = () => {
      c.name = name.value || c.name;
      this.changed();
      this.leaf.updateHeader?.();
    };
    const actions = head.createDiv({ cls: "swrpg-actions" });
    this.button(actions, "Open sheet", () => {
      if (this.file) void this.app.workspace.getLeaf("split").openFile(this.file);
    });
    const npc = isNpc(c);
    if (npc && !NPC_TABS.some(([id]) => id === this.tab)) this.tab = "profile";
    if (!npc && !TABS.some(([id]) => id === this.tab)) this.tab = "basics";
    this.button(actions, "Export JSON", () => {
      if (this.file) void this.plugin.exportFile(this.file);
    });
    if (import_obsidian.Platform.isDesktopApp) this.button(actions, "Export PDF", () => {
      if (this.file) void this.plugin.exportPdf(this.file);
    });
    for (const [key, label] of [["homebrew", "Homebrew"], ["respec", "reSpec"]]) {
      const l = actions.createEl("label", { cls: "swrpg-toggle", text: label });
      const cb = l.createEl("input", { type: "checkbox" });
      l.prepend(cb);
      cb.checked = this.plugin.opts[key];
      cb.onchange = async () => {
        this.plugin.opts[key] = cb.checked;
        await this.plugin.saveSettings();
        this.rules = await this.plugin.rules();
        this.render();
      };
    }
    if (npc) this.button(actions, "Export Star Wars Adversaries JSON", () => {
      if (this.file) void this.plugin.exportSwa(this.file);
    });
    else this.button(actions, "Export OggDude XML", () => {
      if (this.file) void this.plugin.exportOggDude(this.file);
    });
    const strip = root.createDiv({ cls: "swrpg-strip" });
    const stat = (label, value, cls = "") => {
      const s = strip.createDiv({ cls: `swrpg-stat ${cls}` });
      s.createDiv({ text: String(value), cls: "swrpg-stat-value" });
      s.createDiv({ text: label, cls: "swrpg-stat-label" });
    };
    if (npc) stat("Type", c.npc.type, "is-xp");
    else {
      stat("XP unspent", xp.available, xp.available < 0 ? "is-bad" : "is-xp");
      stat("XP earned", xp.total);
    }
    for (const k of CHARS) stat(CHAR_ABBR[k], r.char(c, k));
    stat(npc && c.npc.type === "Minion" ? "Wounds each" : "Wounds", d.wounds);
    if (!npc || c.npc.type === "Nemesis") stat("Strain", d.strain);
    stat("Soak", d.soak);
    stat("Def M/R", `${d.defMelee}/${d.defRanged}`);
    stat("Enc", `${d.encumbrance}/${d.encThreshold}`, d.encumbrance > d.encThreshold ? "is-bad" : "");
    if (d.forceRating) stat("Force", d.forceRating);
    if (this.unsaved) root.createDiv({ cls: "swrpg-warnings", text: "Not saved: the sheet has hand edits you chose not to overwrite. Your next change will ask again." });
    const warns = r.warnings(c);
    if (warns.length) {
      const det = root.createEl("details", { cls: "swrpg-warnings" });
      det.createEl("summary", { text: `\u26A0 ${warns.length} thing${warns.length > 1 ? "s" : ""} to check` });
      const ul = det.createEl("ul");
      for (const w of warns) ul.createEl("li", { text: w });
    }
    const tabs = root.createDiv({ cls: "swrpg-tabs" });
    for (const [id, label] of npc ? NPC_TABS : TABS) {
      const t = tabs.createEl("button", { text: label, cls: id === this.tab ? "is-active" : "" });
      t.onclick = () => {
        this.tab = id;
        this.render();
      };
    }
    const body = root.createDiv({ cls: "swrpg-body" });
    switch (this.tab) {
      case "basics":
        this.basics(body, c, r);
        break;
      case "skills":
        this.skills(body, c, r);
        break;
      case "talents":
        this.talents(body, c, r);
        break;
      case "force":
        this.force(body, c, r);
        break;
      case "gear":
        this.gear(body, c, r);
        break;
      case "story":
        this.story(body, c);
        break;
      case "xp":
        this.xpTab(body, c, r);
        break;
      case "profile":
        this.npcProfile(body, c, c.npc, r);
        break;
      case "npcskills":
        this.npcSkills(body, c, c.npc, r);
        break;
      case "npctalents":
        this.npcTalents(body, c, c.npc, r);
        break;
      case "npcnotes":
        this.npcNotes(body, c, c.npc);
        break;
    }
    root.scrollTop = scroll;
  }
  // ---------- NPCs ----------
  /** A number input where blank means "work it out". */
  override(parent, label, value, auto, set2) {
    const f = this.field(parent, label);
    const i = f.createEl("input", { type: "number", cls: "swrpg-num" });
    i.value = value == null ? "" : String(value);
    i.placeholder = `${auto} (auto)`;
    i.onchange = () => {
      set2(i.value.trim() === "" ? null : Number(i.value));
      this.changed();
    };
    f.createSpan({ cls: "swrpg-muted", text: value == null ? " worked out" : ` set (auto would be ${auto})` });
  }
  npcProfile(el, c, n, r) {
    const ix = r.ix;
    this.portraitField(el, c);
    const top = el.createDiv({ cls: "swrpg-grid2" });
    const tf = this.field(top, "Adversary type").createEl("select");
    for (const t of ADVERSARY_TYPES) tf.createEl("option", { text: t, value: t });
    tf.value = n.type;
    tf.onchange = () => {
      n.type = tf.value;
      this.changed();
    };
    if (n.type === "Minion") this.stepper(this.field(top, "Minions in the group"), n.groupSize, (v) => n.groupSize = v, 1, 20);
    el.createDiv({ cls: "swrpg-muted", text: n.type === "Minion" ? "Minions: no strain (strain damage becomes wounds), no individual skill ranks \u2014 a group's skill rank is one less than its size, and Critical Injuries defeat a minion outright." : n.type === "Rival" ? "Rivals: no strain threshold (strain damage becomes wounds), and they're defeated at their wound threshold or by any Critical Injury the GM chooses." : "Nemeses: full characters, with a strain threshold and Critical Injuries like a player character's." });
    const sf = this.field(el, "Species (optional)");
    const row = sf.createDiv({ cls: "swrpg-row" });
    const sp = r.species(c);
    if (sp) this.link(row, sp.name);
    else row.createSpan({ text: c.species || "None", cls: "swrpg-muted" });
    this.button(row, sp ? "Change" : "Choose species", () => this.pick(
      ix.c.species.filter((s) => this.plugin.opts.homebrew || !s.homebrew),
      (s) => `${s.name} \u2014 ${CHARS.map((k) => s.chars[k]).join("/")} \xB7 WT ${s.wound} \xB7 ST ${s.strain}`,
      (s) => {
        c.species = s.name;
      },
      "Species\u2026"
    ));
    if (sp) {
      this.button(row, "Use species characteristics", () => {
        for (const k of CHARS) n.chars[k] = sp.chars[k];
        this.changed();
      });
      if (sp.abilities) this.button(row, "Add species abilities", () => {
        for (const para of sp.abilities.split(/\n+/).map((x) => x.replace(/^[-*]\s*/, "").trim()).filter(Boolean)) {
          const m = /^\*\*([^*]+?):?\*\*:?\s*(.*)$/.exec(para);
          n.abilities.push(m ? { name: m[1].replace(/:$/, ""), text: m[2] } : { name: para.slice(0, 40), text: para });
        }
        this.changed();
      });
    }
    if (c.speciesNotes) el.createDiv({ cls: "swrpg-warnings", text: c.speciesNotes });
    el.createEl("h3", { text: "Characteristics" });
    const chars = el.createDiv({ cls: "swrpg-chars" });
    for (const k of CHARS) {
      const box = chars.createDiv({ cls: "swrpg-char" });
      this.link(box, CHAR_NAME3[k]);
      this.stepper(box, n.chars[k], (v) => n.chars[k] = v, 1, 7);
    }
    el.createEl("h3", { text: "Stat block" });
    el.createDiv({ cls: "swrpg-muted", text: "Leave a box blank to work it out from characteristics, armour and talents (player-character formulas; minions: Brawn + 3 wounds each). Published adversaries often differ, so type the number to fix it." });
    const auto = r.derived({ ...c, npc: { ...n, soak: null, wounds: null, strain: null, defMelee: null, defRanged: null } });
    const g = el.createDiv({ cls: "swrpg-grid3" });
    this.override(g, "Soak", n.soak, auto.soak, (v) => n.soak = v);
    this.override(g, n.type === "Minion" ? "Wounds (each)" : "Wound threshold", n.wounds, auto.wounds, (v) => n.wounds = v);
    if (n.type === "Nemesis") this.override(g, "Strain threshold", n.strain, auto.strain, (v) => n.strain = v);
    this.override(g, "Melee defence", n.defMelee, auto.defMelee, (v) => n.defMelee = v);
    this.override(g, "Ranged defence", n.defRanged, auto.defRanged, (v) => n.defRanged = v);
    this.num(this.field(g, "Force rating"), c.forceRatingBase, (v) => c.forceRatingBase = v);
    if (n.template) el.createDiv({ cls: "swrpg-muted", text: `Copied from ${n.template}.` });
  }
  npcSkills(el, c, n, r) {
    const minion = n.type === "Minion";
    el.createDiv({ cls: "swrpg-muted", text: minion ? `Tick the group's skills. A group of ${n.groupSize} rolls them at rank ${Math.min(5, n.groupSize - 1)}.` : "Set ranks directly \u2014 adversaries don't pay XP." });
    const t = el.createEl("table", { cls: "swrpg-skills" });
    const cg = t.createEl("colgroup");
    for (const w of ["auto", "4em", "9em", "8em"]) cg.createEl("col").style.width = w;
    for (const type of ["General", "Combat", "Knowledge"]) {
      const gr = t.createEl("tr", { cls: "swrpg-skill-group" });
      gr.createEl("th", { text: `${type} skills`, attr: { colspan: "4" } });
      for (const s of r.ix.c.skills.filter((x) => x.type === type)) {
        const tr = t.createEl("tr");
        const has = s.name in n.skills;
        const nm = tr.createEl("td");
        this.link(nm, s.name, s.display);
        tr.createEl("td", { text: CHAR_ABBR[s.char] }).addClass("swrpg-muted");
        const rk = tr.createEl("td");
        if (minion) {
          const cb = rk.createEl("input", { type: "checkbox" });
          cb.checked = has;
          cb.onchange = () => {
            if (cb.checked) n.skills[s.name] = 0;
            else delete n.skills[s.name];
            this.changed();
          };
        } else this.stepper(rk, n.skills[s.name] ?? 0, (v) => {
          if (v > 0) n.skills[s.name] = v;
          else delete n.skills[s.name];
        }, 0, 5);
        const p = r.skillPool(c, s);
        tr.createEl("td", { text: has || !minion ? dice(p.proficiency, p.ability) : "" });
      }
    }
  }
  npcTalents(el, c, n, r) {
    const ix = r.ix;
    const top = el.createDiv({ cls: "swrpg-row" });
    top.createEl("strong", { text: "Talents" });
    this.button(top, "Add talent\u2026", () => this.pick(
      ix.c.talents.filter((t) => this.plugin.opts.homebrew || !t.homebrew),
      (t) => `${t.display}${t.ranked ? " (ranked)" : ""}${t.activation ? ` \u2014 ${t.activation}` : ""}`,
      (t) => {
        const cur = n.talents.find((x) => x.name === t.name);
        if (cur) cur.ranks++;
        else n.talents.push({ name: t.name, ranks: 1 });
      },
      "Talent\u2026"
    ));
    this.button(top, "Custom talent", () => {
      n.talents.push({ name: "New talent", ranks: 1, text: "" });
      this.changed();
    });
    if (!n.talents.some((t) => t.name === "Adversary talent") && n.type !== "Minion")
      this.button(top, "Add Adversary", () => {
        n.talents.push({ name: "Adversary talent", ranks: 1 });
        this.changed();
      });
    for (const t of n.talents) {
      const tal = ix.talent.get(t.name);
      const card = el.createDiv({ cls: "swrpg-card" });
      const row = card.createDiv({ cls: "swrpg-row" });
      if (tal) this.link(row, tal.name, tal.display);
      else this.text(row, t.name, (v) => t.name = v, "Talent name");
      this.stepper(row, t.ranks, (v) => t.ranks = v, 1, 10);
      this.button(row, "\u2715", () => {
        n.talents.splice(n.talents.indexOf(t), 1);
        this.changed();
      });
      this.text(card, t.text ?? "", (v) => t.text = v || void 0, tal ? "Stat-block wording (blank = first sentence of the talent's rules)" : "What it does").addClass("swrpg-grow");
    }
    const ab = el.createDiv({ cls: "swrpg-row" });
    ab.createEl("strong", { text: "Abilities" });
    this.button(ab, "Add ability", () => {
      n.abilities.push({ name: "", text: "" });
      this.changed();
    });
    for (const [label, a] of [["Silhouette 0", { name: "Silhouette 0", text: "" }], ["Droid", { name: "Droid", text: "does not need to breathe, eat, or drink and can survive in vacuum and underwater; immune to poisons and toxins" }]])
      if (!n.abilities.some((x) => x.name === a.name)) this.button(ab, `+ ${label}`, () => {
        n.abilities.push({ ...a });
        this.changed();
      });
    for (const a of n.abilities) {
      const card = el.createDiv({ cls: "swrpg-card" });
      const row = card.createDiv({ cls: "swrpg-row" });
      this.text(row, a.name, (v) => a.name = v, "Ability name");
      this.button(row, "\u2715", () => {
        n.abilities.splice(n.abilities.indexOf(a), 1);
        this.changed();
      });
      this.text(card, a.text, (v) => a.text = v, "What it does", true);
    }
  }
  npcNotes(el, c, n) {
    this.text(this.field(el, "Tactics & GM notes"), n.tactics, (v) => n.tactics = v, "How they fight, what they want, when they flee\u2026", true);
    const mot = el.createDiv({ cls: "swrpg-card" });
    const mo = mot.createDiv({ cls: "swrpg-row" });
    mo.createEl("strong", { text: "Motivations" });
    this.button(mo, "Add", () => {
      c.motivations.push({ kind: "Motivation", name: "", notes: "" });
      this.changed();
    });
    for (const m of c.motivations) {
      const row = mot.createDiv({ cls: "swrpg-row" });
      this.text(row, m.kind, (v) => m.kind = v, "Ambition / Cause / Belief\u2026");
      this.text(row, m.name, (v) => m.name = v, "Specific");
      this.text(row, m.notes, (v) => m.notes = v, "Notes").addClass("swrpg-grow");
      this.button(row, "\u2715", () => {
        c.motivations.splice(c.motivations.indexOf(m), 1);
        this.changed();
      });
    }
    const d = el.createDiv({ cls: "swrpg-grid3" });
    for (const k of ["gender", "age", "height", "build", "hair", "eyes"])
      this.text(this.field(d, k[0].toUpperCase() + k.slice(1)), c.description[k], (v) => c.description[k] = v);
    this.text(this.field(el, "Appearance"), c.description.features, (v) => c.description.features = v, "", true);
    this.text(this.field(el, "Background"), c.description.background, (v) => c.description.background = v, "", true);
  }
  /** Portrait: a vault image, an uploaded file (saved as an attachment) or a URL. */
  portraitField(el, c) {
    const f = this.field(el, "Portrait");
    const row = f.createDiv({ cls: "swrpg-portrait-row" });
    const p = c.portrait?.trim();
    if (p) {
      const src = /^https?:\/\//i.test(p) ? p : (() => {
        const file = this.app.vault.getFileByPath(p);
        return file ? this.app.vault.getResourcePath(file) : "";
      })();
      if (src) row.createEl("img", { cls: "swrpg-portrait", attr: { src, alt: c.name } });
      else row.createSpan({ cls: "swrpg-warnings", text: `Image not found: ${p}` });
    }
    const btns = row.createDiv({ cls: "swrpg-row" });
    const IMG = /\.(png|jpe?g|webp|gif|avif|svg)$/i;
    this.button(btns, "Choose from vault\u2026", () => this.pick(this.app.vault.getFiles().filter((x) => IMG.test(x.path)), (x) => x.path, (x) => {
      c.portrait = x.path;
    }, "Image\u2026"));
    this.button(btns, "Pick from file system\u2026", () => {
      const input = createEl("input", { attr: { type: "file", accept: "image/*" } });
      input.onchange = async () => {
        const file = input.files?.[0];
        if (!file || !this.file) return;
        const path = await this.app.fileManager.getAvailablePathForAttachment(`${c.name} portrait.${file.name.split(".").pop() ?? "png"}`, this.file.path);
        const saved = await this.app.vault.createBinary(path, await file.arrayBuffer());
        c.portrait = saved.path;
        this.changed();
      };
      input.click();
    });
    this.text(btns, /^https?:/i.test(p ?? "") ? p : "", (v) => {
      if (v.trim()) c.portrait = v.trim();
    }, "\u2026or paste an image URL");
    if (p) this.button(btns, "Remove", () => {
      c.portrait = void 0;
      this.changed();
    });
    f.createDiv({ cls: "swrpg-muted", text: "Shown at the top of the sheet and kept on every save. Also the note's `portrait` property, so you can set it there or use it in a Bases card view." });
  }
  basics(el, c, r) {
    const ix = r.ix;
    this.portraitField(el, c);
    const grid = el.createDiv({ cls: "swrpg-grid2" });
    this.text(this.field(grid, "Player"), c.player, (v) => c.player = v);
    const g = this.field(grid, "Setting").createEl("select");
    for (const k of ["EotE", "AoR", "FaD", "Mixed"]) g.createEl("option", { text: k, value: k });
    g.value = c.game;
    g.onchange = () => {
      c.game = g.value;
      this.changed();
    };
    const sf = this.field(el, "Species");
    const sp = r.species(c);
    const row = sf.createDiv({ cls: "swrpg-row" });
    if (sp) this.link(row, sp.name);
    else row.createSpan({ text: c.species || "None", cls: "swrpg-muted" });
    this.button(row, sp ? "Change" : "Choose species", () => this.pick(
      ix.c.species.filter((s) => this.plugin.opts.homebrew || !s.homebrew),
      (s) => `${s.name} \u2014 ${CHARS.map((k) => s.chars[k]).join("/")} \xB7 WT ${s.wound} \xB7 ST ${s.strain} \xB7 ${s.xp} XP`,
      (s) => {
        c.species = s.name;
        c.xpStart = null;
        c.speciesFreeRanks = s.freeRanks.length;
        c.freeCareerRanks = s.careerFreeRanks ?? 4;
        c.freeSpecRanks = s.specFreeRanks ?? 2;
      },
      "Species\u2026"
    ));
    if (sp) {
      sf.createDiv({ cls: "swrpg-muted", text: `${CHARS.map((k) => `${CHAR_ABBR[k]} ${sp.chars[k]}`).join(" \xB7 ")} \xB7 Wounds ${sp.wound}+Br \xB7 Strain ${sp.strain}+Will \xB7 ${sp.xp} XP` });
      if (sp.abilities) this.md(sf, sp.abilities);
      const notes = [
        ...sp.freeRanks.map((x) => `Free species rank: ${x.split("|").map((k) => k.trim().startsWith("any") ? k.trim() : `[[${k.trim()}]]`).join(" or ")} \u2014 set it as a Free rank on the skills tab`),
        ...sp.freeTalents.map((x) => `Free talent: ${x.split("|").map((k) => `[[${k.trim()}]]`).join(" or ")}${x.includes("|") ? " (choose one; note it below)" : " (counted automatically)"}`),
        ...sp.careerFreeRanks != null ? [`Free career-skill ranks: ${sp.careerFreeRanks}`] : [],
        ...sp.specFreeRanks != null ? [`Free specialisation-skill ranks: ${sp.specFreeRanks}`] : [],
        ...sp.rules
      ];
      if (notes.length) this.md(sf, notes.map((x) => `- **Builder:** ${x}`).join("\n"));
    }
    if (/droid/i.test(c.species)) {
      const mf = el.createDiv({ cls: "swrpg-card" });
      const l = mf.createEl("label", { cls: "swrpg-toggle" });
      const cb = l.createEl("input", { type: "checkbox" });
      cb.checked = !!c.mcam;
      l.createSpan({ text: " Include content from Memory Cores and Motivators" });
      cb.onchange = () => {
        c.mcam = cb.checked || void 0;
        this.changed();
      };
      mf.createDiv({ cls: "swrpg-muted", text: "A community droid supplement by Matope: locomotion, hardware and programming options bought with starting XP, added under Upgrades (Force & other XP tab). It's homebrew \u2014 get your GM's approval before relying on it." });
    }
    const cf = this.field(el, "Career");
    const cs = cf.createEl("select");
    cs.createEl("option", { text: "\u2014 choose \u2014", value: "" });
    for (const k of ix.c.careers) cs.createEl("option", { text: `${k.name}${k.books.length ? `  (${k.books.slice(0, 2).join(", ")})` : ""}`, value: k.name });
    cs.value = c.career;
    cs.onchange = () => {
      c.career = cs.value;
      this.changed();
    };
    const career = r.career(c);
    if (career) {
      const skillLine = cf.createDiv({ cls: "swrpg-muted" });
      skillLine.createSpan({ text: "Career skills: " });
      career.skills.forEach((s, i) => {
        if (i) skillLine.createSpan({ text: ", " });
        this.link(skillLine, s, ix.findSkill(s)?.display ?? s);
      });
    }
    const ssf = this.field(el, "Starting specialisation");
    const start = c.specs[0];
    const ss = ssf.createEl("select");
    ss.createEl("option", { text: "\u2014 choose \u2014", value: "" });
    const options = ix.c.specs.filter((s) => career ? s.careers.includes(career.name) : true);
    for (const s of options) ss.createEl("option", { text: `${s.name}${s.homebrew ? " (homebrew)" : ""}`, value: s.name });
    if (start && !options.some((s) => s.name === start.name)) ss.createEl("option", { text: `${start.name} (not in this career)`, value: start.name });
    ss.value = start?.name ?? "";
    ss.onchange = () => {
      if (!ss.value) return;
      const apply = () => {
        c.specs[0] = { name: ss.value, cost: 0, talents: [] };
        this.changed();
      };
      if (start && start.talents.length) void this.confirm(`Replace ${start.name}? Its ${start.talents.length} bought talents will be removed.`).then((ok) => {
        if (ok) apply();
        else ss.value = start.name;
      });
      else apply();
    };
    const rules = el.createDiv({ cls: "swrpg-grid3" });
    const xpf = this.field(rules, `Starting XP (species: ${sp?.xp ?? "\u2014"})`);
    this.num(xpf, c.xpStart ?? sp?.xp ?? 0, (v) => c.xpStart = v === sp?.xp ? null : v);
    this.num(this.field(rules, "Free career-skill ranks"), c.freeCareerRanks, (v) => c.freeCareerRanks = v);
    this.num(this.field(rules, "Free spec-skill ranks"), c.freeSpecRanks, (v) => c.freeSpecRanks = v);
    this.num(this.field(rules, "Species free ranks"), c.speciesFreeRanks, (v) => c.speciesFreeRanks = v);
    this.num(this.field(rules, "Base Force rating"), c.forceRatingBase, (v) => c.forceRatingBase = v);
    const done = this.field(rules, "Creation finished").createEl("input", { type: "checkbox" });
    done.checked = c.creationDone;
    done.onchange = () => {
      c.creationDone = done.checked;
      this.changed();
    };
    el.createDiv({
      cls: "swrpg-muted",
      text: "Core rules: one free rank in 4 career skills and 2 of the starting specialisation's skills (rank 2 max at creation); Force and Destiny careers start with Force rating 1. Droids and some species change these numbers \u2014 the species notes above say how. Tick \u201CCreation finished\u201D once play starts: characteristics lock and skills can go to 5."
    });
    const bon = el.createDiv({ cls: "swrpg-grid3" });
    for (const [k, label] of [["wounds", "Extra wounds"], ["strain", "Extra strain"], ["soak", "Extra soak"], ["defMelee", "Extra melee def"], ["defRanged", "Extra ranged def"]])
      this.num(this.field(bon, label), c.bonuses[k], (v) => c.bonuses[k] = v);
  }
  skills(el, c, r) {
    el.createEl("h3", { text: "Characteristics" });
    const cg = el.createDiv({ cls: "swrpg-chars" });
    for (const k of CHARS) {
      const box = cg.createDiv({ cls: "swrpg-char" });
      box.createDiv({ text: String(r.char(c, k)), cls: "swrpg-char-value" });
      box.createDiv({ text: CHAR_NAME3[k], cls: "swrpg-char-label" });
      const base = r.baseChar(c, k), buys = c.charBuys[k] ?? 0;
      const s = this.stepper(box, buys, (v) => c.charBuys[k] = v, 0, c.creationDone ? buys : CREATION_CHAR_CAP - base);
      s.title = "Ranks bought with XP at creation";
      const nextCost = charStepCost(base + buys + 1);
      box.createDiv({ cls: "swrpg-muted", text: c.creationDone ? "locked" : base + buys < CREATION_CHAR_CAP ? `next: ${nextCost} XP` : "max" });
      const ded = r.dedication(c, k);
      if (ded) box.createDiv({ cls: "swrpg-muted", text: `+${ded} Dedication` });
      const bonus = box.createDiv({ cls: "swrpg-muted" });
      bonus.createSpan({ text: "other +" });
      this.num(bonus, c.charBonus[k] ?? 0, (v) => c.charBonus[k] = v, "swrpg-num tiny");
    }
    const career = r.careerSkills(c);
    const cap = c.creationDone ? SKILL_CAP : CREATION_SKILL_CAP;
    let freeUsed = 0;
    for (const e of Object.values(c.skills)) freeUsed += e.free ?? 0;
    const budget = c.freeCareerRanks + c.freeSpecRanks + c.speciesFreeRanks;
    el.createEl("h3", { text: `Skills` });
    el.createDiv({ cls: "swrpg-muted", text: `Free ranks used ${freeUsed} of ${budget}. Rank cap ${cap}${c.creationDone ? "" : " during creation"}. Career skills cost 5 \xD7 new rank; others +5.` });
    const t = el.createEl("table", { cls: "swrpg-skills" });
    const cols = t.createEl("colgroup");
    for (const w of ["34%", "9%", "14%", "14%", "7%", "7%", "15%"]) cols.createEl("col").style.width = w;
    const h = t.createEl("thead").createEl("tr");
    for (const x of ["Skill", "Career", "Free", "Bought", "Rank", "Next", "Dice"]) h.createEl("th", { text: x });
    const body = t.createEl("tbody");
    for (const type of ["General", "Combat", "Knowledge"]) {
      body.createEl("tr", { cls: "swrpg-group" }).createEl("td", { text: type, attr: { colspan: "7" } });
      for (const s of r.ix.c.skills.filter((x) => x.type === type)) this.skillRow(body, c, r, s, career.has(s.name), cap);
    }
  }
  skillRow(t, c, r, s, isCareer, capAll) {
    const cap = Math.max(capAll, r.skillCap(c, s.name));
    const e = c.skills[s.name] ?? {};
    const edit = (f) => {
      c.skills[s.name] = e;
      f(e);
    };
    const rank = r.skillRank(c, s.name);
    const tr = t.createEl("tr", { cls: rank ? "is-trained" : "" });
    const n = tr.createEl("td");
    this.link(n, s.name, s.display);
    n.createSpan({ text: ` (${CHAR_ABBR[s.char]})`, cls: "swrpg-muted" });
    const cc = tr.createEl("td", { cls: "swrpg-center" });
    const box = cc.createEl("input", { type: "checkbox" });
    box.checked = isCareer;
    const extra = c.extraCareerSkills.includes(s.name);
    box.disabled = isCareer && !extra;
    box.title = box.disabled ? "Career skill from the career or a specialisation" : "Mark as an extra career skill (species, talent, etc.)";
    box.onchange = () => {
      c.extraCareerSkills = box.checked ? [...c.extraCareerSkills, s.name] : c.extraCareerSkills.filter((x) => x !== s.name);
      this.changed();
    };
    this.stepper(tr.createEl("td"), e.free ?? 0, (v) => edit((x) => x.free = v), 0, 2);
    const granted = r.grantedRanks(c, s.name);
    this.stepper(tr.createEl("td"), e.bought ?? 0, (v) => edit((x) => x.bought = v), 0, Math.max(0, cap - (e.free ?? 0) - granted));
    const rk = tr.createEl("td", { text: String(rank || "\u2013"), cls: "swrpg-center" });
    if (granted) {
      rk.createSpan({ cls: "swrpg-muted", text: ` (+${granted} upgrade)` });
      rk.title = "Includes ranks granted by upgrades (Force & other XP tab).";
    }
    tr.createEl("td", { text: rank < cap ? `${skillStepCost(rank + 1, isCareer)}` : "max", cls: "swrpg-muted swrpg-center" });
    const p = r.skillPool(c, s);
    tr.createEl("td", { text: dice(p.proficiency, p.ability) });
  }
  talents(el, c, r) {
    const add = el.createDiv({ cls: "swrpg-row" });
    this.button(add, "Add specialisation\u2026", () => {
      const owned = new Set(c.specs.map((s) => s.name));
      const list = r.ix.c.specs.filter((s) => !owned.has(s.name));
      this.pick(list, (s) => {
        const cost = c.specs.length ? r.nextSpecCost(c, s) : 0;
        return `${s.name} \u2014 ${s.universal ? "universal" : s.careers.join(", ") || "no career"} \u2014 ${cost} XP${r.isInCareer(c, s) ? "" : " (out of career)"}`;
      }, (s) => {
        c.specs.push({ name: s.name, cost: c.specs.length ? r.nextSpecCost(c, s) : 0, talents: [] });
      }, "Specialisation\u2026");
    }, "mod-cta");
    add.createSpan({ cls: "swrpg-muted", text: "Click a talent to buy or refund it. Ctrl/Cmd-hover a name to preview its note." });
    c.specs.forEach((e, si) => {
      const sp = r.ix.spec.get(e.name);
      const sec = el.createDiv({ cls: "swrpg-spec" });
      const h = sec.createDiv({ cls: "swrpg-spec-head" });
      const title = h.createEl("h3");
      if (sp && !sp.fromDataset) this.link(title, e.name);
      else title.setText(e.name);
      h.createSpan({ cls: "swrpg-muted", text: `${si === 0 ? "starting" : `${e.cost} XP`}${sp?.fromDataset ? ` \xB7 from ${sp.fromDataset}` : ""}` });
      if (sp) {
        const bonus = h.createSpan({ cls: "swrpg-muted" });
        bonus.createSpan({ text: " \xB7 bonus career skills: " });
        sp.bonusSkills.forEach((s, i) => {
          if (i) bonus.createSpan({ text: ", " });
          this.link(bonus, s, r.ix.findSkill(s)?.display ?? s);
        });
        if (!sp.links) h.createSpan({ cls: "swrpg-badge", text: "tree links unknown" }).title = "This note has no tree_links_* properties, so every neighbouring box is assumed joined.";
      }
      if (si > 0) {
        const costIn = h.createSpan({ cls: "swrpg-muted", text: " cost " });
        this.num(costIn, e.cost, (v) => e.cost = v, "swrpg-num tiny");
      }
      this.button(h, "Remove", () => {
        const go = () => {
          c.specs.splice(c.specs.indexOf(e), 1);
          this.changed();
        };
        if (e.talents.length) void this.confirm(`Remove ${e.name} and its ${e.talents.length} talents?`).then((ok) => ok && go());
        else go();
      }, "mod-warning");
      if (!sp) {
        sec.createDiv({ text: "Not found in the vault." });
        return;
      }
      this.tree(sec, c, r, e, sp);
    });
    const extra = el.createDiv({ cls: "swrpg-spec" });
    const eh = extra.createDiv({ cls: "swrpg-spec-head" });
    eh.createEl("h3", { text: "Talents from outside the trees" });
    this.button(eh, "Add talent\u2026", () => this.pick(
      r.ix.c.talents.filter((t) => this.plugin.opts.homebrew || !t.homebrew),
      (t) => `${t.display}${t.ranked ? " (ranked)" : ""}`,
      (t) => {
        (c.extraTalents ??= []).push({ name: t.name, ranks: 1, cost: 0, source: "" });
      },
      "Talent\u2026"
    ));
    extra.createDiv({ cls: "swrpg-muted", text: "Droid hardware, cybernetics, a GM award\u2026 They count towards ranks and stats like tree talents. Set the XP they cost (0 if free)." });
    for (const t of c.extraTalents ?? []) {
      const row = extra.createDiv({ cls: "swrpg-row" });
      const tal = r.ix.talent.get(t.name);
      if (tal && !tal.fromDataset) this.link(row, tal.name, tal.display);
      else this.text(row, t.name, (v) => t.name = v, "Talent");
      row.createSpan({ cls: "swrpg-muted", text: "ranks" });
      this.stepper(row, t.ranks, (v) => t.ranks = v, 1, 10);
      row.createSpan({ cls: "swrpg-muted", text: "XP" });
      this.num(row, t.cost, (v) => t.cost = v, "swrpg-num tiny");
      this.text(row, t.source, (v) => t.source = v, "From\u2026 (memory core, cybernetic arm\u2026)").addClass("swrpg-grow");
      this.button(row, "\u2715", () => {
        c.extraTalents.splice(c.extraTalents.indexOf(t), 1);
        this.changed();
      });
    }
  }
  tree(sec, c, r, e, sp) {
    const grid = sec.createDiv({ cls: "swrpg-tree" });
    const strict = this.plugin.opts.strictTrees;
    const ranks = r.talentRanks(c);
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 4; col++) {
        const i = row * 4 + col;
        const cell2 = sp.tree[i];
        const t = r.ix.talent.get(cell2.talent);
        const owned = e.talents.includes(i);
        const reachable = r.reachable(sp, e.talents, i);
        const box = grid.createDiv({ cls: `swrpg-talent ${owned ? "is-owned" : reachable ? "is-open" : "is-locked"}` });
        box.style.gridRow = String(row * 2 + 1);
        box.style.gridColumn = String(col * 2 + 1);
        const top = box.createDiv({ cls: "swrpg-talent-top" });
        top.createSpan({ text: `${talentCost(i)}`, cls: "swrpg-talent-cost" });
        if (t?.activation) top.createSpan({ text: t.activation.replace(/^Active \((.*)\)$/, "$1"), cls: "swrpg-talent-act" });
        if (t?.force) top.createSpan({ text: "Force", cls: "swrpg-talent-act" });
        const nm = box.createDiv({ cls: "swrpg-talent-name" });
        if (t && !t.fromDataset) this.link(nm, cell2.talent, cell2.label);
        else nm.setText(cell2.label);
        if (owned && t?.ranked) box.createDiv({ cls: "swrpg-muted", text: `rank ${ranks.get(cell2.talent)?.ranks ?? 1} total` });
        if (t?.description) box.title = t.description.replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (_m, a, b) => b || a).slice(0, 600);
        if (owned && cell2.talent === "Dedication talent") {
          const s = box.createEl("select");
          s.createEl("option", { text: "choose\u2026", value: "" });
          for (const k of CHARS) s.createEl("option", { text: CHAR_NAME3[k], value: k });
          s.value = e.choices?.[i] ?? "";
          s.onclick = (ev) => ev.stopPropagation();
          s.onchange = () => {
            (e.choices ??= {})[i] = s.value;
            this.changed();
          };
        }
        box.onclick = (ev) => {
          if (ev.target.closest("a, select")) return;
          if (owned) {
            e.talents = e.talents.filter((x) => x !== i);
            if (e.choices) delete e.choices[i];
          } else {
            if (strict && !reachable) {
              new import_obsidian.Notice("Not joined to a talent you own. (Turn off \u201CEnforce talent tree paths\u201D in settings to override.)");
              return;
            }
            e.talents.push(i);
          }
          this.changed();
        };
        if (col < 3) this.connector(grid, row * 2 + 1, col * 2 + 2, "h", sp.links ? sp.links.right[row][col] : null, owned && e.talents.includes(i + 1));
        if (row < 4) this.connector(grid, row * 2 + 2, col * 2 + 1, "v", sp.links ? sp.links.down[row][col] : null, owned && e.talents.includes(i + 4));
      }
    }
  }
  connector(grid, row, col, dir, joined2, lit) {
    const k = grid.createDiv({ cls: `swrpg-link swrpg-link-${dir} ${joined2 === null ? "is-unknown" : joined2 ? "is-joined" : "is-gap"} ${lit && joined2 !== false ? "is-lit" : ""}` });
    k.style.gridRow = String(row);
    k.style.gridColumn = String(col);
  }
  force(el, c, r) {
    const ix = r.ix;
    const fr = r.derived(c).forceRating;
    const add = el.createDiv({ cls: "swrpg-row" });
    const owned = new Set(c.powers.map((p) => `${p.kind}:${p.name}`));
    const addPower = (kind, name, tree) => {
      if (tree) c.powers.push({ kind, name, nodes: [] });
      else c.purchases.push({ kind, name, detail: kind === "force" ? "Basic power" : "Base ability", cost: kind === "force" ? 10 : 30 });
    };
    this.button(add, "Force power\u2026", () => this.pick(
      ix.c.forcePowers.filter((p) => !owned.has(`force:${p.name}`)),
      (p) => `${p.name}${p.tree ? "" : " (no tree data \u2014 priced by hand)"}${p.fromDataset ? ` \xB7 ${p.fromDataset}` : ""}`,
      (p) => addPower("force", p.name, !!p.tree),
      "Force power\u2026"
    ), "mod-cta");
    this.button(add, "Signature ability\u2026", () => this.pick(
      ix.c.signatures.filter((p) => !owned.has(`signature:${p.name}`)),
      (p) => `${p.name}${p.careers.length ? ` \u2014 ${p.careers.join(", ")}` : ""}${p.tree ? "" : " (no tree data)"}${p.fromDataset ? ` \xB7 ${p.fromDataset}` : ""}`,
      (p) => addPower("signature", p.name, !!p.tree),
      "Signature ability\u2026"
    ));
    this.button(add, "Other XP spend", () => {
      c.purchases.push({ kind: "other", name: "", detail: "", cost: 0 });
      this.changed();
    });
    add.createSpan({ cls: "swrpg-muted", text: `Force rating ${fr}. Click a box to buy or refund it.` });
    for (const p of c.powers) {
      const t = r.powerTree(p.kind, p.name);
      const sec = el.createDiv({ cls: "swrpg-spec" });
      const h = sec.createDiv({ cls: "swrpg-spec-head" });
      const title = h.createEl("h3");
      const entry = p.kind === "force" ? ix.forcePower.get(p.name) : ix.signature.get(p.name);
      if (entry && !entry.fromDataset) this.link(title, p.name);
      else title.setText(p.name);
      h.createSpan({ cls: "swrpg-muted", text: `${p.kind === "force" ? "Force power" : "Signature ability"} \xB7 ${treeCost(t, p.nodes)} XP${t?.minForceRating ? ` \xB7 needs Force rating ${t.minForceRating}` : ""}` });
      this.button(h, "Remove", () => {
        const go = () => {
          c.powers.splice(c.powers.indexOf(p), 1);
          this.changed();
        };
        if (p.nodes.length) void this.confirm(`Remove ${p.name} and its ${p.nodes.length} bought boxes?`).then((ok) => ok && go());
        else go();
      }, "mod-warning");
      if (!t) {
        sec.createDiv({ text: "No tree data (was its dataset removed?)." });
        continue;
      }
      this.abilityTree(sec, p, t);
    }
    const manual = c.purchases;
    if (manual.length) {
      el.createEl("h3", { text: "Priced by hand" });
      el.createDiv({ cls: "swrpg-muted", text: "Force powers and signature abilities without tree data, and any other XP spend." });
      for (const p of manual) {
        const row = el.createDiv({ cls: "swrpg-row swrpg-card" });
        row.createSpan({ cls: "swrpg-badge", text: p.kind });
        const known = p.kind === "force" ? ix.forcePower.get(p.name) : p.kind === "signature" ? ix.signature.get(p.name) : void 0;
        if (known && !known.fromDataset) this.link(row.createEl("strong"), p.name);
        else this.text(row, p.name, (v) => p.name = v, "What was bought");
        const fp = p.kind === "force" ? ix.forcePower.get(p.name) : void 0;
        if (fp?.upgrades.length) {
          const sel = row.createEl("select");
          sel.createEl("option", { text: p.detail || "Upgrade\u2026", value: "" });
          fp.upgrades.forEach((u, i) => sel.createEl("option", { text: u.length > 80 ? u.slice(0, 80) + "\u2026" : u, value: String(i) }));
          sel.onchange = () => {
            const u = fp.upgrades[Number(sel.value)];
            if (u) {
              p.detail = u;
              this.changed();
            }
          };
        } else this.text(row, p.detail, (v) => p.detail = v, "Upgrade / detail").addClass("swrpg-grow");
        this.num(row, p.cost, (v) => p.cost = v);
        row.createSpan({ text: "XP", cls: "swrpg-muted" });
        if (p.kind !== "other") this.button(row, "+ upgrade", () => {
          manual.push({ kind: p.kind, name: p.name, detail: "", cost: 5 });
          this.changed();
        });
        this.button(row, "\u2715", () => {
          manual.splice(manual.indexOf(p), 1);
          this.changed();
        });
      }
    }
    const up = el.createDiv({ cls: "swrpg-spec" });
    const uh = up.createDiv({ cls: "swrpg-spec-head" });
    uh.createEl("h3", { text: "Upgrades" });
    if (c.mcam) this.button(uh, "Add from Memory Cores and Motivators\u2026", () => void this.plugin.upgradePresets().then((list) => {
      if (!list.length) {
        new import_obsidian.Notice("No \u201CMemory Cores and Motivators\u201D (or \u201CDroid Hardware\u201D) note found in the vault.");
        return;
      }
      this.pick(list, (p) => `${p.upgrade.name} \u2014 ${p.upgrade.cost} XP${Object.keys(p.upgrade.chars).length ? ` \xB7 ${Object.entries(p.upgrade.chars).map(([k, v]) => `${CHAR_ABBR[k]} +${v}`).join(", ")}` : ""}`, (p) => {
        (c.upgrades ??= []).push(structuredClone(p.upgrade));
      }, "Memory Cores and Motivators option\u2026");
    }), "mod-cta");
    this.button(uh, "Add upgrade", () => {
      (c.upgrades ??= []).push({ name: "", cost: 25, chars: {}, skills: [], talents: [], notes: "" });
      this.changed();
    });
    up.createDiv({ cls: "swrpg-muted", text: "Droid hardware and programming, cybernetics, anything bought with XP that grants characteristics, skill ranks or talents. Granted ranks cost no XP; bought ranks go on top." });
    if (c.mcam) up.createDiv({ cls: "swrpg-warnings", text: "Memory Cores and Motivators is homebrew \u2014 get your GM's approval. Its options are part of species selection: buy them with starting XP, at creation." });
    for (const u of c.upgrades ?? []) {
      const card = up.createDiv({ cls: "swrpg-card" });
      const row = card.createDiv({ cls: "swrpg-row" });
      this.text(row, u.name, (v) => u.name = v, "Upgrade name (Reinforced, Espionage programming\u2026)").addClass("swrpg-grow");
      row.createSpan({ cls: "swrpg-muted", text: "XP" });
      this.num(row, u.cost, (v) => u.cost = v, "swrpg-num tiny");
      this.button(row, "\u2715", () => {
        c.upgrades.splice(c.upgrades.indexOf(u), 1);
        this.changed();
      });
      const chars = card.createDiv({ cls: "swrpg-row" });
      chars.createSpan({ cls: "swrpg-muted", text: "Characteristics:" });
      for (const k of CHARS) {
        const box = chars.createSpan({ cls: "swrpg-upgrade-char" });
        box.createSpan({ text: `${CHAR_ABBR[k]} ` });
        this.stepper(box, u.chars[k] ?? 0, (v) => {
          if (v) u.chars[k] = v;
          else delete u.chars[k];
        }, -2, 3);
      }
      const sk = card.createDiv({ cls: "swrpg-row" });
      sk.createSpan({ cls: "swrpg-muted", text: "Skill ranks:" });
      u.skills.forEach((name, i) => {
        const chip = sk.createSpan({ cls: "swrpg-chip" });
        this.link(chip, name, r.ix.findSkill(name)?.display ?? name);
        this.button(chip, "\u2715", () => {
          u.skills.splice(i, 1);
          this.changed();
        });
      });
      this.button(sk, "+ skill", () => this.pick(r.ix.c.skills, (x) => x.display, (x) => {
        u.skills.push(x.name);
      }, "Skill\u2026"));
      const tl = card.createDiv({ cls: "swrpg-row" });
      tl.createSpan({ cls: "swrpg-muted", text: "Talents:" });
      u.talents.forEach((name, i) => {
        const chip = tl.createSpan({ cls: "swrpg-chip" });
        const t = r.ix.talent.get(name);
        if (t && !t.fromDataset) this.link(chip, name, t.display);
        else chip.createSpan({ text: name });
        this.button(chip, "\u2715", () => {
          u.talents.splice(i, 1);
          this.changed();
        });
      });
      this.button(tl, "+ talent", () => this.pick(r.ix.c.talents.filter((x) => this.plugin.opts.homebrew || !x.homebrew), (x) => x.display, (x) => {
        u.talents.push(x.name);
      }, "Talent\u2026"));
      this.text(card, u.notes, (v) => u.notes = v, "What else it does (remove setback from Perception\u2026)");
    }
  }
  abilityTree(sec, p, t) {
    const grid = sec.createDiv({ cls: "swrpg-tree" });
    const strict = this.plugin.opts.strictTrees;
    const rows = Math.max(...t.nodes.map((n) => n.row)) + 1;
    for (const n of t.nodes) {
      const id = nodeId(n);
      const owned = p.nodes.includes(id);
      const ok = buyable(t, p.nodes, n);
      const box = grid.createDiv({ cls: `swrpg-talent swrpg-power ${owned ? "is-owned" : ok ? "is-open" : "is-locked"}` });
      box.style.gridRow = String(n.row * 2 + 1);
      box.style.gridColumn = `${n.col * 2 + 1} / span ${n.span * 2 - 1}`;
      const top = box.createDiv({ cls: "swrpg-talent-top" });
      top.createSpan({ text: `${n.cost}`, cls: "swrpg-talent-cost" });
      box.createDiv({ cls: "swrpg-talent-name", text: n.name });
      if (n.description) {
        const d = box.createDiv({ cls: "swrpg-power-desc" });
        void import_obsidian.MarkdownRenderer.render(this.app, n.description, d, this.file?.path ?? "", this);
      }
      box.onclick = (ev) => {
        if (ev.target.closest("a")) return;
        if (owned) p.nodes = p.nodes.filter((x) => x !== id);
        else {
          if (strict && !ok) {
            new import_obsidian.Notice("Not joined to a box you own.");
            return;
          }
          p.nodes.push(id);
        }
        this.changed();
      };
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) {
      const here = t.nodes.find((n) => n.row === r && c >= n.col && c < n.col + n.span);
      if (!here) continue;
      if (c < 3 && t.right[r]?.[c]) {
        const next = t.nodes.find((n) => n.row === r && c + 1 >= n.col && c + 1 < n.col + n.span);
        if (next && next !== here) this.connector(grid, r * 2 + 1, c * 2 + 2, "h", true, p.nodes.includes(nodeId(here)) && p.nodes.includes(nodeId(next)));
      }
      if (r < rows - 1) {
        const below = t.nodes.find((n) => n.row === r + 1 && c >= n.col && c < n.col + n.span);
        if (below) this.connector(grid, r * 2 + 2, c * 2 + 1, "v", !!t.down[r]?.[c], p.nodes.includes(nodeId(here)) && p.nodes.includes(nodeId(below)));
      }
    }
  }
  gear(el, c, r) {
    const ix = r.ix;
    const top = el.createDiv({ cls: "swrpg-row" });
    top.createSpan({ text: "Credits" });
    this.num(top, c.credits, (v) => c.credits = v);
    const pay = this.plugin.opts.deductCredits;
    const hb = this.plugin.opts.homebrew;
    const addItem = (kind, name, price) => {
      c.inventory.push({ kind, name, qty: 1, equipped: kind !== "gear", attachments: [], notes: "" });
      if (pay && price) c.credits -= price;
    };
    const money = (n) => n == null ? "?" : n.toLocaleString("en-GB");
    this.button(top, "Weapon\u2026", () => this.pick(ix.c.weapons.filter((w) => hb || !w.homebrew), (w) => `${w.name} \u2014 ${w.skill}, dmg ${w.addsBrawn ? "+" : ""}${w.damage}, crit ${w.crit ?? "\u2014"}, ${w.range} \xB7 ${money(w.price)} cr${w.restricted ? " (R)" : ""}`, (w) => addItem("weapon", w.name, w.price), "Weapon\u2026"));
    this.button(top, "Armour\u2026", () => this.pick(ix.c.armour.filter((w) => hb || !w.homebrew), (a) => `${a.name} \u2014 soak ${a.soak}, def ${a.defense} \xB7 ${money(a.price)} cr`, (a) => addItem("armour", a.name, a.price), "Armour\u2026"));
    this.button(top, "Gear\u2026", () => this.pick(ix.c.gear.filter((w) => hb || !w.homebrew), (g) => `${g.name} \xB7 ${money(g.price)} cr`, (g) => addItem("gear", g.name, g.price), "Gear\u2026"));
    const custom = top.createEl("select");
    custom.createEl("option", { text: "Custom item\u2026", value: "" });
    for (const k of ["weapon", "armour", "gear"]) custom.createEl("option", { text: `Custom ${k}`, value: k });
    custom.onchange = () => {
      const kind = custom.value;
      if (!kind) return;
      c.inventory.push({
        kind,
        custom: true,
        name: `New ${kind}`,
        qty: 1,
        equipped: kind !== "gear",
        attachments: [],
        notes: "",
        stats: kind === "weapon" ? { skill: "Ranged (Light)", damage: 5, crit: 3, range: "Medium", special: "", encumbrance: 1, hardPoints: 0 } : kind === "armour" ? { soak: 1, defense: 0, encumbrance: 1, hardPoints: 0 } : { encumbrance: 1 }
      });
      this.openStats.add(c.inventory.length - 1);
      this.changed();
    };
    el.createDiv({ cls: "swrpg-muted", text: `${pay ? "Adding an item or attachment deducts its price (turn off in settings); removing doesn't refund. " : ""}Untick \u201Ccarried\u201D for things stowed on the ship \u2014 they don't count towards encumbrance.` });
    for (const kind of ["weapon", "armour", "gear"]) {
      const list = c.inventory.filter((i) => i.kind === kind);
      if (!list.length) continue;
      el.createEl("h3", { text: kind === "weapon" ? "Weapons" : kind === "armour" ? "Armour" : "Gear" });
      for (const i of list) this.itemCard(el, c, r, i, pay);
    }
  }
  /** Inventory rows whose stats editor is open (by index). */
  openStats = /* @__PURE__ */ new Set();
  itemCard(el, c, r, i, pay) {
    const ix = r.ix;
    const idx = c.inventory.indexOf(i);
    const st = itemStats(i, ix);
    const card = el.createDiv({ cls: "swrpg-card swrpg-item" });
    const hd = card.createDiv({ cls: "swrpg-row" });
    if (i.custom) this.text(hd, i.name, (v) => i.name = v).addClass("swrpg-item-name");
    else this.link(hd.createEl("strong"), i.name);
    if (i.custom) hd.createSpan({ cls: "swrpg-badge", text: "custom" });
    const q = hd.createSpan({ cls: "swrpg-muted", text: "qty " });
    this.num(q, i.qty, (v) => i.qty = Math.max(1, v), "swrpg-num tiny");
    const eqL = hd.createEl("label", { cls: "swrpg-toggle", text: i.kind === "armour" ? "worn" : "carried" });
    eqL.title = "Unticked = stowed (on the ship): doesn't count towards encumbrance" + (i.kind === "armour" ? " or soak/defence" : "");
    const eq = eqL.createEl("input", { type: "checkbox" });
    eqL.prepend(eq);
    eq.checked = i.equipped;
    eq.onchange = () => {
      i.equipped = eq.checked;
      this.changed();
    };
    const spacer = hd.createDiv({ cls: "swrpg-grow" });
    void spacer;
    this.button(hd, this.openStats.has(idx) ? "Hide stats" : i.custom ? "Edit stats" : "Override stats", () => {
      if (this.openStats.has(idx)) this.openStats.delete(idx);
      else this.openStats.add(idx);
      this.render();
    });
    this.button(hd, "\u2715", () => {
      c.inventory.splice(idx, 1);
      this.openStats.clear();
      this.changed();
    });
    const line = card.createDiv({ cls: "swrpg-muted" });
    if (i.kind === "weapon") {
      const s = ix.findSkill(st.skill);
      const p = s ? r.skillPool(c, s) : null;
      line.setText(`${s?.display ?? (st.skill || "no skill")} \xB7 damage ${st.addsBrawn ? `${r.char(c, "brawn") + st.damage} (Br+${st.damage})` : st.damage} \xB7 crit ${st.crit ?? "\u2014"} \xB7 ${st.range || "\u2014"}${st.qualities.length ? ` \xB7 ${st.qualities.join(", ")}` : ""} \xB7 enc ${st.encumbrance ?? "\u2014"} ${p ? dice(p.proficiency, p.ability) : ""}`);
    } else if (i.kind === "armour") line.setText(`soak ${st.soak} \xB7 defence ${st.defense} \xB7 enc ${st.encumbrance ?? "\u2014"}${st.qualities.length ? ` \xB7 ${st.qualities.join(", ")}` : ""}`);
    else line.setText(`enc ${st.encumbrance ?? "\u2014"}`);
    for (const n of st.notes) card.createDiv({ cls: "swrpg-muted swrpg-item-note", text: `\u2022 ${n}` });
    if (this.openStats.has(idx)) this.statsEditor(card, i);
    this.tweakRow(card, c, r, i);
    const nr = card.createDiv({ cls: "swrpg-row" });
    this.text(nr, i.notes, (v) => i.notes = v, "Notes").addClass("swrpg-grow");
    if (i.kind === "gear" && !i.attachments.length && !st.hardPoints) return;
    const used = hardPointsUsed(i, ix);
    const ah = card.createDiv({ cls: "swrpg-row" });
    ah.createSpan({ text: `Attachments \u2014 hard points ${used} / ${st.hardPoints ?? "?"}`, cls: used > (st.hardPoints ?? 99) ? "swrpg-bad" : "swrpg-muted" });
    const free = (st.hardPoints ?? 0) - used;
    this.button(ah, "Add attachment\u2026", () => this.pick(
      ix.c.attachments.filter((w) => (this.plugin.opts.homebrew || !w.homebrew) && (w.fits === "" || w.fits === i.kind)),
      (a) => `${a.name} \u2014 ${a.hardPoints ?? 0} HP${(a.hardPoints ?? 0) > free ? " (won't fit)" : ""} \xB7 ${a.price == null ? "?" : a.price.toLocaleString("en-GB")} cr${a.options.length ? ` \xB7 ${a.options.length} mod option${a.options.length > 1 ? "s" : ""}` : ""}`,
      (a) => {
        if ((a.hardPoints ?? 0) > free) {
          new import_obsidian.Notice(`${a.name} needs ${a.hardPoints} hard points; ${i.name} has ${Math.max(0, free)} free. (Raise the item's hard points with \u201COverride stats\u201D if your GM allows it.)`);
          return;
        }
        i.attachments.push({ name: a.name, mods: {} });
        if (pay && a.price) c.credits -= a.price;
      },
      `Attachment\u2026 (${Math.max(0, free)} hard point${free === 1 ? "" : "s"} free)`
    ));
    for (const [ai, att] of i.attachments.entries()) {
      const def = ix.attachment.get(att.name);
      const box = card.createDiv({ cls: "swrpg-attachment" });
      const row = box.createDiv({ cls: "swrpg-row" });
      if (def) this.link(row.createEl("strong"), att.name);
      else row.createEl("strong", { text: att.name });
      if (def?.hardPoints != null) row.createSpan({ cls: "swrpg-muted", text: `${def.hardPoints} HP` });
      row.createDiv({ cls: "swrpg-grow" });
      this.button(row, "\u2715", () => {
        i.attachments.splice(ai, 1);
        this.changed();
      });
      if (def?.base) this.md(box, `**Base:** ${def.base}`);
      if (def?.options.length) {
        const mods = box.createDiv({ cls: "swrpg-mods" });
        mods.createDiv({ cls: "swrpg-muted", text: "Modifications (each needs a Mechanics check to install):" });
        for (const o of def.options) {
          const mr = mods.createDiv({ cls: "swrpg-row" });
          this.stepper(mr, att.mods?.[o.text] ?? 0, (v) => {
            (att.mods ??= {})[o.text] = v;
            if (!v) delete att.mods[o.text];
          }, 0, o.count);
          mr.createSpan({ cls: "swrpg-muted", text: `of ${o.count}` });
          this.md(mr, o.text).addClass("swrpg-grow");
        }
      }
    }
  }
  /** Talent tweaks (Jury Rigged, Tinkerer, …): chips for what's applied, and a picker limited to owned talents with uses left. */
  tweakRow(card, c, r, i) {
    const ranks = r.talentRanks(c);
    const row = card.createDiv({ cls: "swrpg-row swrpg-tweaks" });
    row.createSpan({ cls: "swrpg-muted", text: "Talent tweaks:" });
    (i.tweaks ?? []).forEach((t, ti) => {
      const chip = row.createSpan({ cls: "swrpg-chip" });
      const label = t.source === "Other" ? "Other" : r.ix.talent.get(t.source)?.display ?? t.source.replace(/ talent$/, "");
      chip.createSpan({ text: `${label}: ${TWEAK_LABEL[t.effect]}` });
      this.button(chip, "\u2715", () => {
        i.tweaks.splice(ti, 1);
        if (!i.tweaks.length) delete i.tweaks;
        this.changed();
      });
    });
    const sel = row.createEl("select");
    sel.createEl("option", { text: "Apply\u2026", value: "" });
    for (const [talent, rule] of Object.entries(TALENT_TWEAKS)) {
      const have = ranks.get(talent)?.ranks ?? 0;
      if (!have) continue;
      const effects = rule.effects[i.kind];
      if (!effects.length) continue;
      const usedItems = c.inventory.filter((x) => x !== i && x.tweaks?.some((t) => t.source === talent)).length;
      const onThis = (i.tweaks ?? []).filter((t) => t.source === talent).length;
      const left = rule.uses === "ranks" ? have - usedItems - (onThis ? 1 : 0) : Infinity;
      const full = onThis >= rule.perItem || rule.uses === "ranks" && !onThis && left <= 0;
      const name = r.ix.talent.get(talent)?.display ?? talent;
      const group = sel.createEl("optgroup");
      group.label = `${name} (rank ${have}${rule.uses === "ranks" ? `, ${Math.max(0, have - usedItems - (onThis ? 1 : 0))} item${have - usedItems === 1 ? "" : "s"} left` : ""})`;
      for (const e of effects) {
        const o = group.createEl("option", { text: `${name}: ${TWEAK_LABEL[e]}`, value: `${talent}|${e}` });
        o.disabled = full;
        o.title = rule.note;
      }
    }
    const other = sel.createEl("optgroup");
    other.label = "Other (GM ruling, gear, story)";
    for (const e of OTHER_TWEAKS) other.createEl("option", { text: `Other: ${TWEAK_LABEL[e]}`, value: `Other|${e}` });
    sel.onchange = () => {
      const [source, effect] = sel.value.split("|");
      if (!source) return;
      (i.tweaks ??= []).push({ source, effect });
      this.changed();
    };
  }
  statsEditor(card, i) {
    const s = i.stats ??= {};
    const box = card.createDiv({ cls: "swrpg-grid3 swrpg-stats" });
    const numField = (label, key) => {
      const f = this.field(box, label);
      const inp = f.createEl("input", { type: "number", cls: "swrpg-num", value: s[key] == null ? "" : String(s[key]) });
      inp.placeholder = i.custom ? "" : "from vault";
      inp.onchange = () => {
        if (inp.value === "") delete s[key];
        else s[key] = Number(inp.value);
        this.changed();
      };
    };
    const textField = (label, key, placeholder) => {
      const f = this.field(box, label);
      const inp = f.createEl("input", { type: "text", cls: "swrpg-text", value: s[key] ?? "" });
      inp.placeholder = i.custom ? placeholder : "from vault";
      inp.onchange = () => {
        if (inp.value === "") delete s[key];
        else s[key] = inp.value;
        this.changed();
      };
    };
    if (i.kind === "weapon") {
      textField("Skill", "skill", "Ranged (Light)");
      numField("Damage", "damage");
      const f = this.field(box, "Adds Brawn");
      const cb = f.createEl("input", { type: "checkbox" });
      cb.checked = !!s.addsBrawn;
      cb.onchange = () => {
        s.addsBrawn = cb.checked;
        this.changed();
      };
      numField("Crit", "crit");
      textField("Range", "range", "Medium");
      textField("Qualities (comma-separated)", "special", "Stun setting, Pierce 1");
    }
    if (i.kind === "armour") {
      numField("Soak", "soak");
      numField("Defence", "defense");
    }
    numField("Encumbrance", "encumbrance");
    if (i.kind !== "gear") numField("Hard points", "hardPoints");
    numField("Price", "price");
    if (!i.custom) card.createDiv({ cls: "swrpg-muted", text: "Leave a box empty to use the vault's value." });
  }
  trackedList(el, title, list, placeholder) {
    const box = el.createDiv({ cls: "swrpg-card" });
    const hd = box.createDiv({ cls: "swrpg-row" });
    hd.createEl("strong", { text: title });
    hd.createSpan({ cls: "swrpg-muted", text: `total ${list.reduce((a, b) => a + b.value, 0)}` });
    this.button(hd, "Add", () => {
      list.push({ type: "", value: 10, notes: "" });
      this.changed();
    });
    for (const o of list) {
      const row = box.createDiv({ cls: "swrpg-row" });
      this.text(row, o.type, (v) => o.type = v, placeholder);
      this.num(row, o.value, (v) => o.value = v);
      this.text(row, o.notes, (v) => o.notes = v, "Notes").addClass("swrpg-grow");
      this.button(row, "\u2715", () => {
        list.splice(list.indexOf(o), 1);
        this.changed();
      });
    }
  }
  story(el, c) {
    if (c.game !== "AoR" && c.game !== "FaD" || c.obligations.length) this.trackedList(el, "Obligation", c.obligations, "Type (Debt, Bounty\u2026)");
    if (c.game === "AoR" || c.game === "Mixed" || c.duties.length) this.trackedList(el, "Duty", c.duties, "Type (Combat Victory\u2026)");
    const mor = el.createDiv({ cls: "swrpg-card" });
    const mh = mor.createDiv({ cls: "swrpg-row" });
    mh.createEl("strong", { text: "Morality" });
    const on = mh.createEl("input", { type: "checkbox" });
    on.checked = !!c.morality;
    on.onchange = () => {
      c.morality = on.checked ? { value: 50, strength: "", weakness: "" } : null;
      this.changed();
    };
    if (c.morality) {
      const m = c.morality;
      const row = mor.createDiv({ cls: "swrpg-row" });
      this.num(row, m.value, (v) => m.value = v);
      this.text(row, m.strength, (v) => m.strength = v, "Emotional strength");
      this.text(row, m.weakness, (v) => m.weakness = v, "Emotional weakness");
    }
    const mot = el.createDiv({ cls: "swrpg-card" });
    const mo = mot.createDiv({ cls: "swrpg-row" });
    mo.createEl("strong", { text: "Motivations" });
    this.button(mo, "Add", () => {
      c.motivations.push({ kind: "Motivation", name: "", notes: "" });
      this.changed();
    });
    for (const m of c.motivations) {
      const row = mot.createDiv({ cls: "swrpg-row" });
      this.text(row, m.kind, (v) => m.kind = v, "Ambition / Cause / Belief\u2026");
      this.text(row, m.name, (v) => m.name = v, "Specific");
      this.text(row, m.notes, (v) => m.notes = v, "Notes").addClass("swrpg-grow");
      this.button(row, "\u2715", () => {
        c.motivations.splice(c.motivations.indexOf(m), 1);
        this.changed();
      });
    }
    const d = el.createDiv({ cls: "swrpg-grid3" });
    for (const k of ["gender", "age", "height", "build", "hair", "eyes"])
      this.text(this.field(d, k[0].toUpperCase() + k.slice(1)), c.description[k], (v) => c.description[k] = v);
    this.text(this.field(el, "Distinguishing features"), c.description.features, (v) => c.description.features = v, "", true);
    this.text(this.field(el, "Background"), c.description.background, (v) => c.description.background = v, "", true);
    this.text(this.field(el, "Species choices & notes (sub-species, free cybernetics, extra limbs\u2026)"), c.speciesNotes, (v) => c.speciesNotes = v, "", true);
  }
  xpTab(el, c, r) {
    const xp = r.xpBreakdown(c);
    const t = el.createEl("table", { cls: "swrpg-xp" });
    const row = (a, b) => {
      const tr = t.createEl("tr");
      tr.createEl("td", { text: a });
      tr.createEl("td", { text: String(b) });
    };
    row("Earned", xp.total);
    row("Characteristics", xp.characteristics);
    row("Skills", xp.skills);
    row("Specialisations", xp.specializations);
    row("Talents", xp.talents);
    row("Force", xp.force);
    row("Signature", xp.signature);
    row("Upgrades", xp.upgrades);
    row("Other", xp.other);
    row("Unspent", xp.available);
    const bonus = el.createDiv({ cls: "swrpg-card" });
    const bh = bonus.createDiv({ cls: "swrpg-row" });
    bh.createEl("strong", { text: "Starting bonuses" });
    bh.createSpan({ cls: "swrpg-muted", text: "e.g. +10 XP for extra Obligation, Duty or Morality trade" });
    this.button(bh, "Add", () => {
      c.xpBonus.push({ label: "", amount: 5 });
      this.changed();
    });
    for (const b of c.xpBonus) {
      const rw = bonus.createDiv({ cls: "swrpg-row" });
      this.text(rw, b.label, (v) => b.label = v, "Reason").addClass("swrpg-grow");
      this.num(rw, b.amount, (v) => b.amount = v);
      this.button(rw, "\u2715", () => {
        c.xpBonus.splice(c.xpBonus.indexOf(b), 1);
        this.changed();
      });
    }
    const log = el.createDiv({ cls: "swrpg-card" });
    const lh = log.createDiv({ cls: "swrpg-row" });
    lh.createEl("strong", { text: "Awards" });
    this.button(lh, "Award XP", () => {
      c.xpLog.push({ date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), amount: 10, note: "" });
      this.changed();
    }, "mod-cta");
    for (const a of [...c.xpLog].reverse()) {
      const rw = log.createDiv({ cls: "swrpg-row" });
      this.text(rw, a.date, (v) => a.date = v, "Date");
      this.num(rw, a.amount, (v) => a.amount = v);
      this.text(rw, a.note, (v) => a.note = v, "Session / reason").addClass("swrpg-grow");
      this.button(rw, "\u2715", () => {
        c.xpLog.splice(c.xpLog.indexOf(a), 1);
        this.changed();
      });
    }
  }
};

// src/oggdude-keys.json
var oggdude_keys_default = { armour: { AC: "Armored Clothing", AEG: "Adverse Environment Gear", ALLENGHELVEST: "Alliance Engineer's Helmet and Vest", ALLIANCELTSTEALTH: "Alliance Light Stealth Armor", ANCBATARM: "Ancient Battle Armor", ANIPRO: "AniPro Layered Beast Armor", ARC: "Phase I ARC Trooper Armor", ARMDROPSUIT: "Armored Drop Suit", ARMROBE: "Armored Robes", BANAL: "Banal Apparel", BEASTHIDE: "Beast-hide Armor", BIOGELSUIT: "Biogel Suit", BLASTVEST: "Blast Vest", BOBAFETTARMOR: "Boba Fett's Armor", BODYSUIT: "Polis Massan Bodysuit", CAPARIBEAST: "Capari-series Padded Beast Armor", CARGOCL: "Cargo Clothes", CATCHVEST: "Catch Vest", CHARGESUIT: "'Storm' Charge Suit", CHITIN: "Chitin Armor", CLIMBSUIT: "Climbsuit", CLOAKCOAT: "Cloaking Coat", CLONEDIVE: "Clone Dive Armor", CLONERECON: "Clone Reconnaissance Armor", CONROBE: "Concealing Robes", CRASHGEAR: "Crash Gear", CRASHSUIT: "A - KT Shockrider Crash Suit", CRESHARMOR: "Cresh 'Luck' Armor", DARTHVADERARMOR: "Darth Vader's Armor", DIPROBE: "Diplomat's Robes", DIVESUIT: "SeaScape Diving Suit", ENVIROSUIT: "Enviro-suit", FABPROT: "Fabricators' Protective Gear", FLAKVEST: "Mk III Flak Vest", FLAREJACK: "Flare Jacket", FLIGHTCF9: "CF-9 Republic Naval Flight Suit", FLIGHTTX3: "TX-3 Combat Flight Suit", FORMCOUNARM: "Formal Council Armor", GSUIT: "G-suit", GUNDSCAV: "'Gundark' Scav-Suit", HAULHARN: "Hauling Harness", HBA: "Heavy Battle Armor", HC: "Heavy Clothing", HOLOCOST: "Holographic Costume", HT77COLDARM: "HT-77 Cold Assault Armor", HUNTTROPHARM: "Hunter's Trophy Armor", HUTTSHELLARMOR: "Hutt Shell Armor", HVYROBES: "Heavy Robes", IMPHAZARD: "Imperial Hazard Trooper Armor", IMPSTORMCOMM: "Imperial Storm Commando Armor", INDFLDDISR: "Individual Field Disruptor", JEDIBA: "Jedi Battle Armor", JEDICOMM: "Jedi Commander Armor", JEDIRECON: "Jedi Reconnaissance Armor", JEDITEMGUAARM: "Jedi Temple Guard Armor", JEDITRAINSUIT: "Training Suit", JEDITRAINSUITW: "Training Suit", KATARNCOMM: "Katarn-class Commando Armor", KAVDANNPA: "Kav-Dann Power Armor", LECOUT: "Lector's Outfit", LEVPOWARM: "Leviathan Power Armor", MANDOARM: "Mandalorian Armor", MECHUTILSUIT: "Mechanic's Utility Suit", MEGAFAUNA: "H-series Megafauna Carriage", MK1KATARN: "Katarn-class Commando Armor", MKIIINSARM: "Mk II 'Hotspot' Insulated Armor", MKIXMIM: "Mk IX Personal Mimetic Concealment Suit", MODARMORIII: "Type III 'Berethron' Personal Modular Armor", MOUNTARMOR: "Mountaineer Armor", NOBREG: "Noble Regalia", NOMADCOAT: "Nomad Greatcoat", P14: "P-14 Hazardous Industry Suit", PAD: "Padded Armor", PDS: "Personal Deflector Shield", PERFATT: "Performer's Attire", PHASEIARC: "Phase I ARC Trooper Armor", PHASEICLONE: "Phase I Clone Trooper Armor", PHASEIIARC: "Phase II ARC Trooper Armor", PHASEIICLONE: "Phase II Clone Trooper Armor", PIONEER: "Pioneer Armor", PITCREWCOV: "Pit Crew Coveralls", POWCAPARM: "Powered Capacitive Armor", REBELHEAVY: "Rebel Heavy Battle Armor", REFBODYGL: "Reflect Body Glove", REINFENVIRO: "Reinforced Environment Gear", RESPROBES: "Resplendent Robes", RIDINGTACK: "Caballerin-Series Riding Tack", RIOTARM: "Riot Armor", RIOTARMOR: "Mk IV Riot Armor", SAKSHADOW: "Sakiyan Shadowsuit", SCAVCLONE: "Scavenged Clone Armor", SECSKIN: "Second Skin Armor", SITHPAIN: "Sith Pain Harness", SMUGGLERSTRENCHCOAT: "Smuggler's Trenchcoat", STEELSKIN: "Mk II 'Steelskin' Anti-concussive Armor", SURVIVALARMOR: "Survivalist Armor", THINSUIT: "Thinsuit", TIMBERCUIR: "Timber Cuirass", UTILITYVEST: "Tracker Utility Vest", VERPFIBUARM: "Verpine Fiber Ultramesh Armor", WATERWEAVE: "Waterweave", WINGCOMMANDER: "Wing Commander Armored Flight Suit", ZEPHYRSTEALTH: "Zephyr Stealth Suit" }, attachments: { ALLTERLEGS: "All-Terrain Legs", AMPCHAMBER: "Amplifying Chamber", AMPHIBMOD: "Amphibious Modification", AMPHMOD: "Amphibious Modification", ARMCOMCORE: "Armored Computer Core", ARMINS: "Armor Insert", ARMSPIKE: "Armor Spikes", ASCENGUN: "Ascension Gun", ASEA: "Advanced Subspace Encryption Array", ASTROBRAIN: "Astrogation Droid Brain", ASTROMECH: "Astromech Droid Socket", ATA: "Advanced Targeting Array", AUGBUFF: "Augmented Buffer", AUGSPIN: "Augmented Spin Barrel", AUGVIBROMOTOR: "Augmented Vibro-motor", AUTOWEAPMOUNT: "Automated Weapon Mounting", AX108BUZZER: "Ax-108 'Ground Buzzer' Surface-Defense Blaster Cannon", BARABLS: "Barab Ingot", BAYONET: "Bayonet", BEAMSPLIT: "Beam Splitter", BIOFEED: "Biofeedback System", BIOSUPPORT: "Bio-Support Dispenser", BIPOD: "Bipod Mount", BLADEDRAIN: "Blade Drain", BLASTACT: "Blaster Actuating Module", BLASTDAMP: "Blaster Energy Dampener", BLASTSIGHT: "Built-in Blaster Sight", BLASTSUPP: "Blaster Suppressor", BOOTBLADE: "Boot Blade", BOWACC: "Bowcaster Accelerator Enhancement", BRAUD: "Briefing Auditorium", CATFAILMOD: "Catastrophic Failure Modification", CCARRAY: "Cyclic Crystal Array", CEREADORN: "Ceremonial Adornment", CHRISTOPHCRYS: "Christophsis Crystal", CLOAKDEV: "Cloaking Device", CLOAKSMUGG: "Cloaked Smuggling Compartments", CLONEBIN: "Clone Polarized Electrobinoculars", CLONEFIRE: "Clone Firing Key", COLLAVOID: "Collision Avoidance System", COMBTEST: "Combat Tested", COMLINKBUG: "Comlink Bug", COMPONENT: "Componentization", CONCCLIMBCORD: "Concealed Climbing Cord", CONTFIELD: "Containment Field", CORRUPTCRYS: "Corrupted Crystal", CORTFOR: "Cortosis Forging", CRACKEDCRYS: "Cracked Crystal", CURVEDHILT: "Curved Hilt", CUSTGRIP: "Custom Grip", CUSTOMFIT: "Custom Fit", CW: "Cortosis Weave", DAMPEMIT: "Damping Emitter", DANTARI: "Dantari Crystal", DARTGUN: "Dart Gun", DECOYBUOY: "Decoy Buoy", DRAGITE: "Dragite Gem", DROIDBRAINDEF: "Droid Brain Defense System", DROIDBRAINDETON: "Droid Brain Detonator", DROIDTARGET: "Droid Targeting System", DUALPHASE: "Dual-Phase Modification", ECDA: "Enhanced Carbon-Durasteel Armor", ECMSUITE: "Electronic Countermeasures Suite", ECMSUITETALLANX: "Electronic Countermeasures Suite", ELCOUNTCOUNT: "Electronic Counter-Countermeasures Suite", ELECSIGHTSYS: "Electronic Sighting System", ENCRYCOMP: "Encrypted Computer", ENERDISP: "Energy Dispersion System", ENHHYPSH: "Enhanced Hyperspace Shields", ENHREPULS: "Enhanced Repulsorlift", ENPRISONLOCK: "Enhanced Prisoner Lockup", ENVADAPTKIT: "Environmental Adaptation Kit", ENVSIM: "Environmental Simulators", EOS: "Enhanced Optics Suite", EOVERSET: "Energy Overclock Setting", ETAAN: "Etaan Crystal", EXTHILT: "Extended Hilt", FAG: "Forearm Grip", FFS: "Filed Front Sight", FLICKERPHASE: "Flickerphase Blade", FORRESON: "Force-Attuned Resonator", FUSIONSHUNT: "Fusion Shunt", GALPATRES: "Galven Pattern Resequencing", GENELOCK: "Gene-Lock", GHOSTFIRE: "Ghostfire Crystal", GRAPNEL: "Under-barrel Grapnel Launcher", GRAVMINE: "Gravity Mine Launcher", GRENCLING: "Grenade Cling", GUNNBRAIN: "Gunner Droid Brain", GYROSTAB: "Gyrostabilizer", HAIRTRIG: "Hair Trigger", HANGAR: "Retrofitted Hangar Bay", HARDCIRC: "Hardened Circuits", HARDENED: "Hardened", HCC: "Hydraulic Control Circuits", HEAT: "Heating System", HELMETSCAN: "In-Helmet Scanner", HIDCOMP: "Hidden Compartment", HILTMASK: "Hilt-masking Kit", HNPA: "HoloNet Pirate Array", HOLOCONV: "Holo Converter", HOLOSHELL: "Holographic Shell", HOLOTANK: "Holo-Tank", HULLREINF: "Hull - Keel Reinforcement", HUNTBARREL: "Hunting Barrel", HUSHKIT: "Hush Kit", HYPERDRIVE: "Hyperdrive Generator", ILUM: "Ilum Crystal", INSFIRMECH: "Insulated Firing Mechanisms", INTASCGEAR: "Integrated Ascension Gear", INTBROAD: "Interior Broadcast Suite", INTHOLST: "Integrated Holsters", INTILL: "Integrated Illuminator", INTMEDSYS: "SmartMed 2000 Integrated Med-systems", INTSCAN: "Omniscan 3 Integrated Scanner", INTSCAN2: "Integrated Scanner", INTSLICGEAR: "Integrated Slicer Gear", IONBLAST: "Secondary Ion Blaster", IONEMIT: "Ionizing Emitter Matrix", IONFOCCOIL: "Ionizing Focusing Coils", IONSHIELD: "Ion Shielding", IONTURBINE: "High-Output Ion Turbine", JEDHACR: "Cracked Jedha Crystal", JUMPBOOTS: "Jump Boots", KIIRCOAT: "Kiirium Coating", KIMBER: "Kimber Stone", KRAYT: "Krayt Dragon Pearl", LASERSIGHT: "'Bantha's Eye' Laser Sight", LASFOCUS: "Laser Focusing Array", LIGHTFR: "Lightweight Frame", LORRDIAN: "Lorrdian Gemstone", LOWFRIC: "Low-Friction Coating", LUXPASSCOMP: "Luxury Passenger Compartments", MAGTETH: "Magnetic Weapon Tether", MANDOCHAMBER: "Mandalorian Chamber", MANTHRUST: "Maneuvering Thrusters", MB: "Marksman Barrel", MEPHITE: "Mephite Crystal", MICROROCKARMMOUNT: "Micro-Rocket Armor Mounting", MICROROCKBOOST: "Staged Rocket Booster", MICROROCKGUIDE: "Rocket Guidance System", MICROROCKRACK: "Under-barrel Micro-Rocket Rack", MINELAYER: "Minelayer", MKTARGLOCK: "Marked-Target Firing Lock", MME: "Mono-molecular Edge", MOBLISTEN: "Mobile Listening Post", MOS: "Multi-optic Sight", MOTTRACK: "Motion Tracker", NIGHTCOAT: "Nightshadow Coating", NIGHTSCOPE: "Night Vision Scope", NISHSTONE: "Nishalorite Stone", OCS: "Optical Camouflage System", OEWM: "Oversized External Weapons Mount", ONBOARDAMENUNIT: "Onboard Amenities Unit", OPTENERGCELL: "Optimized Energy Cell", ORDIMPELL: "Ordnance Impeller", OVERACTMOD: "Overcharged Actuating Module", OVERCHIONENG: "Overcharged Ion Engines", OVERCHSHIELD: "Overcharged Shields", OVERPOWERCELL: "Overcharged Power Cell", OVRCHARGEV: "Overcharge Valve", PAIREDW: "Paired Weapons", PASSFOLSUIT: "Passive Foliage Suit", PERVIBROSAW: "Personal Vibrosaw", PHYSCOUNT: "Physical Countermeasures", PHYSENH: "Physiological Enhancement System", PILOTBRAIN: "Autopilot Droid Brain", PISTOLHILT: "Pistol Hilt", PLASMADRILL: "Plasma Drill", PLASMASHIELD: "Portable Plasma Shield", PODCOILS: "High-Output Repulsor Coils", PODCONTCAB: "Podracer Control Cables", PODENGINE: "Pair of Podracer Engines", PODENGINEBOOST: "Engine Boosting System", PODHAND: "Handling Upgrades", PODREICOWL: "Reinforced Engine Cowlings", POISONRES: "Poison Reservoir", POMMELCAP: "Pommel Cap", POSFORDEB: "Foreign Debris Ejector", PROXDET: "Proximity Detonator", PROXDETCOTR: "Proximity Detonator", PROXDETGAG: "Proximity Detonator", PSEUDCLOAK: "Pseudo-Cloaking Device", QUICKSHED: "Quick Shed", RADSHIELD: "Radiation Shielding", RAM: "Ram Attachment", RANGEFIND: "MB-7 'Ranger' Range Finder", RAPIDCARGOEVAC: "Rapid Cargo Evacuation Chute", RAPRECXC: "Rapid-Recharge XCiter", REACPLAT: "Reactive Plating", REFLADAPSKIN: "Reflec Adaptive Skin", REFLEXGRIP: "Reflex Grip", REFSHAD: "Reflec Shadowskin", REINARMPLATE: "Reinforced Armor Plating", REINFGAUNT: "Reinforced Gauntlets", REMAGSH: "Reinforced Magnetic Shielding", REMSAFFEAT: "Removed Safety Features", REPASSLIFT: "Repulsor-Assisted Lifting", REPENH: "Repulsorlift Enhancement", REPULSBOOST: "Repulsorlift Boost", REPULSPACK: "Repulsor Pack", RETGARROTE: "Retractable Garrote", RETWEAPSYS: "Retractable Weapon System", RETWRIST: "Retractable Wrist Blades", RSG: "Reinforced Shield Generator", SACUST: "Superior Armor Customization", SAPITH: "Sapith Gem", SB: "Spread Barrel", SCANPROOF: "Scanner-Proof Hardware", SCANWEAVE: "Scannerweave", SE: "Serrated Edge", SECMEAS: "Security Measures", SECTRANSP: "Secondary Transponder", SEEKERCRYS: "Seeker Crystal", SELFDEST: "Self-Destruct System", SELFREPSYS: "Self-Repair Systems", SENSBAFF: "Sensor Baffler", SENSSHUNT: "Sensor Shunt", SES: "Strength Enhancing System", SETTRIGGER: "Set Trigger", SHADOWSHEATH: "Shadowsheath", SHB: "Shortened Barrel", SHDISCH: "Shield Discharge Pack", SHIENREVGRIP: "Shien Reverse Grip Customization", SHOCKPULSEMIT: "Shock Pulse Emitter", SIGRED: "Weapon Signature Reduction", SLAVECIRC: "Slave Circuit", SLICCOMP: "Slicing Computer", SLUGSUPP: "Slugthrower Suppressor", SMUG: "Smuggling Compartments", SOLARICRYS: "Solari Crystal", SONICSCOPE: "Sonic Scope", SORIAN: "Sorian Crystal", SQUADTACT: "Squad Tactical Systems", STEALTHFGEN: "Stealth Field Generator", STRIPDOWN: "Stripped Down", STUNBLAST: "Stun Blaster Attachment", STUNMAT: "Stun Matrix", STUNPULSE: "Stun Pulse", SUBMINHOLO: "Subminiature Holocam", SUPHILT: "Superior Hilt Personalization", SWC: "Superior Weapon Customization", TACCOMM: "Tactical Command, Control, and Communications Suite", TAINTNIGHT: "Tainted Nightsister Crystal", TARGCOMP: "'Accu-Strike' Integrated Targeting Computer", THEATCOMM: "Theater Command and Control System", THISSCOIL: "Thisspiasian Stabilizing Coils", THOLOHILT: "Tholothian Heartwood Hilt", THONTIIN: "Thontiin Crystal", THREATMON: "Threat Monitor", TIBANNAJACK: "Tibanna-Jacked", TOS: "Telescopic Optical Sight", TRACKSYS: "Tracking System", TRAINEMIT: "Training Lightsaber Emitter", TRIPOD: "Tripod Mount", TSS: "Thermal Shielding System", UBFP: "Under-barrel Flame Projector", UBGL: "Under-barrel Grenade Launcher", UCA: "Upgraded Comms Array", UNDERSCATTER: "Underslung Scattergun", UNSTKYBER: "Unstable Kyber Crystal", UPGFIRE: "Upgraded Firepower", UTILARM: "Utility Arm", VACUUM: "Vacuum Sealed", VARPCRYST: "Varpeline Crystal", VIBBAY: "Vibro-bayonet", WALKHILT: "Walking Stick Hilt Disguise", WATERRECLSUIT: "Water Reclamation System", WEIGHTHEAD: "Weighted Head", WEPHARN: "Weapon Harness", WEPSLING: "Weapon Sling", WHIPTHROW: "Whipcord Thrower", WHISPERTHRUST: "WhisperThrust Engine", XCITEOVER: "XCiter Overcharge", ZOPHIS: "Zophis Crystal" }, careers: { BOUNT: "Bounty Hunter", CLONE: "Clone Soldier", COLO: "Colonist", COMMANDER: "Commander", CONSULAR: "Consular", DIPLOMAT: "Diplomat", ENGINEER: "Engineer", EXPLORER: "Explorer", GUARD: "Guardian", HIREDGUN: "Hired Gun", JEDI: "Jedi", MYSTIC: "Mystic", SEEKER: "Seeker", SENTINEL: "Sentinel", SMUG: "Smuggler", SOLDIER: "Soldier", SPY: "Spy", TECHNICIAN: "Technician", THEACE: "Ace", WAR: "Warrior" }, forceAbilityNames: { ALTERBASIC: "Alter Basic Power", ALTERCONTROL1: "Control: Survival", ALTERCONTROL2: "Control: Concealment", ALTERCONTROL3: "Control: Animal Senses", ALTERCONTROL4: "Control: Firm Terrain", ALTERCONTROL5: "Control: Impassible Terrain", ALTERCONTROL6: "Control: Corrosive Atmosphere", ALTERCONTROL7: "Control: Upgrade Difficulty", ALTERDURATION: "Duration", ALTERMASTERY: "Mastery", ALTERRANGE: "Range", ALTERSTRENGTH: "Strength", BATMEDBASIC: "Battle Meditation Basic Power", BATMEDCONTROL1: "Control: Orders", BATMEDCONTROL2: "Control: Planetary Scale", BATMEDDURATION: "Duration", BATMEDMAGNITUDE: "Magnitude", BATMEDMASTERY: "Mastery", BATMEDRANGE: "Range", BATMEDSTRENGTH: "Strength", BINDBASIC: "Bind Basic Power", BINDCONTROL1: "Control: Strain", BINDCONTROL2: "Control: Move", BINDDURATION: "Duration", BINDMAGNITUDE: "Magnitude", BINDMASTERY: "Mastery", BINDRANGE: "Range", BINDSTRENGTH: "Strength", CONJUREBASIC: "Conjure Basic Power", CONJURECONTROL1: "Control: Defense Qualities", CONJURECONTROL2: "Control: Offense Qualities", CONJUREDURATION: "Duration", CONJUREMAGNITUDE: "Magnitude", CONJUREMASTERY: "Mastery", CONJURENUMBER: "Number", CONJURERANGE: "Range", EBBFLOWBASIC: "Ebb/Flow Basic Power", EBBFLOWCONTROL1: "Control: Question", EBBFLOWCONTROL2: "Control: Threat/Advantage", EBBFLOWCONTROL3: "Control: Failure/Success", EBBFLOWCONTROL4: "Control: Skill Checks", EBBFLOWCONTROL5: "Mastery", EBBFLOWMAGNITUDE: "Magnitude", EBBFLOWRANGE: "Range", EBBFLOWSTRENGTH: "Strength: Strain", EBBFLOWSTRENGTH2: "Strength: Threat/Advantage", EBBFLOWSTRENGTH3: "Strength: Failure/Success", ENDUREBASIC: "Endure Basic Power", ENDURECONTROL: "Control - Additional Injuries", ENDUREDURATION: "Duration", ENDUREMAGNITUDE: "Magnitude", ENDUREMASTERY: "Mastery", ENDURERANGE: "Range", ENDURESTRENGTH1: "Strength - Increase Severity", ENDURESTRENGTH2: "Strength - Ignore Death", ENHANCEBASIC: "Enhance Basic Power", ENHANCECONT0: "Control: Force Leap (Maneuver)", ENHANCECONT1: "Control: Coordination", ENHANCECONT2: "Control: Resilience", ENHANCECONT3: "Control: Force Leap (Horizontal)", ENHANCECONT4: "Control: Piloting - Planetary", ENHANCECONT5: "Control: Brawl", ENHANCECONT6: "Control: Force Leap (Vertical)", ENHANCECONT7: "Control: Piloting - Space", ENHANCECONT8: "Control: Brawn", ENHANCECONT9: "Control: Agility", ENHANCERANGE: "Range", FARSIGHTBASIC: "Farsight Basic Power", FARSIGHTCONTROL1: "Control: Microscopic Details", FARSIGHTCONTROL2: "Control: Transparent", FARSIGHTCONTROL3: "Control: Vigilance", FARSIGHTCONTROL4: "Control: Perception", FARSIGHTCONTROL5: "Control: Panoramic Vision", FARSIGHTCONTROL6: "Control: Fine Details", FARSIGHTDURATION: "Duration", FARSIGHTMASTERY: "Mastery", FARSIGHTRANGE: "Range", FORSEEBASIC: "Foresee Basic Power", FORSEECONTROL1: "Control: Initiative (Success)", FORSEECONTROL2: "Control: Defense", FORSEECONTROL3: "Control: Initiative (Maneuver)", FORSEEDURATION: "Duration", FORSEEMAGNITUDE: "Magnitude", FORSEERANGE: "Range", FORSEESTRENGTH: "Strength", HEALHARMBASIC: "Heal/Harm Basic Power", HEALHARMCONTROL1: "Control: Medicine", HEALHARMCONTROL2: "Control: Strain", HEALHARMCONTROL3: "Control: Status", HEALHARMCONTROL4: "Control: Critical", HEALHARMMAGNITUDE: "Magnitude", HEALHARMMASTERY: "Mastery", HEALHARMRANGE: "Range", HEALHARMSTRENGTH: "Strength", IMBUEBASIC: "Imbue Basic Power", IMBUECONTROL1: "Control: Skill Ranks", IMBUEDURATION: "Duration", IMBUEDURATION2: "Duration", IMBUEMASTERY: "Mastery", IMBUERANGE: "Range", IMBUESTRENGTH: "Strength", INFLUENCEBASIC: "Influence Basic Power", INFLUENCECONTROL1: "Control: Emotion/Belief", INFLUENCECONTROL2: "Control: Skills", INFLUENCEDURATION: "Duration", INFLUENCEMAGNITUDE: "Magnitude", INFLUENCERANGE: "Range", INFLUENCESTRENGTH: "Strength", JERINFBASIC: "Jerserra's Influence Basic Power", JERINFCONTROL1: "Control: Strain", JERINFCONTROL2: "Control: Fear", JERINFCONTROL3: "Control: Willpower", JERINFMAGNITUDE: "Magnitude", JERINFMASTERY1: "Mastery", JERINFMASTERY2: "Mastery", JERINFRANGE: "Range", JERINFSTRENGTH: "Strength", MANIPULATEBASIC: "Manipulate Basic Power", MANIPULATECONTROL1: "Control: Item Damage", MANIPULATECONTROL2: "Control: Increase System Strain", MANIPULATECONTROL3: "Control: Mechanics", MANIPULATECONTROL4: "Control: Heal Droid", MANIPULATECONTROL5: "Control: Inflict Strain", MANIPULATECONTROL6: "Control: Increase Hull Trauma", MANIPULATECONTROL7: "Control: Upgrade Computers and Mechanics", MANIPULATEMASTERY: "Mastery", MANIPULATERANGE: "Range", MANIPULATESTRENGTH: "Strength", MISDIRBASIC: "Misdirect Basic Power", MISDIRCONTROL1: "Control: Appearance", MISDIRCONTROL2: "Control: Illusion", MISDIRCONTROL3: "Control: Combat", MISDIRDURATION: "Duration", MISDIRMAGNITUDE: "Magnitude", MISDIRMASTERY: "Mastery", MISDIRRANGE: "Range", MISDIRSTRENGTH: "Strength", MOVEBASIC: "Move Basic Power", MOVECONTROL1: "Control: Hurl", MOVECONTROL2: "Control: Pull", MOVECONTROL3: "Control: Manipulate", MOVEMAGNITUDE: "Magnitude", MOVERANGE: "Range", MOVESTRENGTH: "Strength", PROTUNLBASICPOWER: "Protect/Unleash Basic Power", PROTUNLCONTROL1: "Control: Defense/Strain", PROTUNLCONTROL2: "Control: All Attacks/Ensnare", PROTUNLCONTROL3: "Control: Incidental/Maneuver", PROTUNLDURATION: "Duration", PROTUNLMAGNITUDE: "Magnitude", PROTUNLMASTERY: "Mastery", PROTUNLRANGE: "Range", PROTUNLSTRENGTH: "Strength", SEEKBASICPOWER: "Seek Basic Power", SEEKCONTROL1: "Control: Skills", SEEKCONTROL2: "Control: Target", SEEKCONTROL3: "Control: Pierce", SEEKDURATION: "Duration", SEEKMAGNITUDE: "Magnitude", SEEKMASTERY: "Mastery", SEEKSTRENGTH: "Strength", SENSEBASIC: "Sense Basic Power", SENSECONTROL1: "Control: Upgrade Difficulty", SENSECONTROL2: "Control: Sense Thoughts", SENSECONTROL3: "Control: Upgrade Ability", SENSEDURATION: "Duration", SENSEMAGNITUDE: "Magnitude", SENSERANGE: "Range", SENSESTRENGTH: "Strength", SUPPRESSBASIC: "Suppress Basic Power", SUPPRESSCONTROL1: "Control: Commit", SUPPRESSCONTROL2: "Control: Destiny", SUPPRESSCONTROL3: "Control: Strain", SUPPRESSDURATION: "Duration", SUPPRESSMASTERY: "Mastery", SUPPRESSRANGE: "Range", SUPPRESSSTRENGTH: "Strength", WARFORBASIC: "Warde's Foresight Basic Power", WARFORCONTROL1: "Control: Successes", WARFORCONTROL2: "Control: Maneuver", WARFORCONTROL3: "Control:  Initiative", WARFORCONTROL4: "Control: Ally Initiative", WARFORDURATION: "Duration", WARFORMAGNITUDE: "Magnitude", WARFORRANGE: "Range", WARFORSTRENGTH: "Strength" }, forcePowers: { ALTER: "Alter", BATMED: "Battle Meditation", BIND: "Bind", CONJURE: "Conjure", EBBFLOW: "Ebb - Flow", ENDURE: "Endure", ENHANCE: "Enhance", FARSIGHT: "Farsight", FORSEE: "Foresee", HEALHARM: "Heal - Harm", IMBUE: "Imbue", INFLUENCE: "Influence", JERINF: "Jerserra's Influence", MANIPULATE: "Manipulate", MISDIRECT: "Misdirect", MOVE: "Move", PROTUNL: "Protect - Unleash", SEEK: "Seek", SENSE: "Sense", SUPPRESS: "Suppress", WARFOR: "Warde's Foresight" }, gear: { "3MALCOMLINK": "3-MAL Secure Comlink", "78BCOUR": "Swift 78B Vessel Courier System", A99AQUABREATH: "A99 Aquata Breather", ACTIVATORDVILONG: "Remote DVI Activator (Long Range)", ADSIGNETRING: "Adamite Signet Ring", AFFIDECRYS: "Affide Crystal", AGENTSBAG: "Agent's Bag", AGLMKIII: "AG - 1 Mk III Targeting Goggles", ALDR8GRAVBIND: "AL-DR8 Grav-Binders", ANTIDOTESET: "Antidote Set", ANTISHBLANK: "Antishock Blanket", APPRAISERSEYE: "Appraiser's Eye", AQUASUIT: "Aquasuit", ARDOS: "Ardos Disk", ASHMALA: "Ashes of Malachor", ATGARARTREM: "Artillery Remote", ATMOREDAMP: "FasClean Atmospheric Reactive Damper", AUTHTOOLS: "Authentication Tools", AVASPCARGO: "Avabush Spice", AVASPDOSE: "Avabush Spice", BACKPACK: "Backpack", BACTAL: "Bacta", BACTAT: "Bacta", BARDCHRON: "Bardottan Chronoscanner", BEARSLOTHVENOM: "Bearsloth Venom", BEASTCALL: "Beast Call", BIND: "Binders", BIOFEEDREG: "Biofeedback Regulator", BLOODSCAN: "Blood Scanner", BOOSTBLCARGO: "Booster Blue", BOOSTBLDOSE: "Booster Blue", BUBSESPICE100: "Bubse Spice", BUBSESPICEDOSE: "Bubse Spice", BURNGEL: "'Quickflash' Burning Gel", CALMSALVE: "Calming Salve", CARGOSCAN: "Cargo Scanner", CASCADER: "BPEA-1A Cascader", CLIMB: "Climbing Gear", COMLINKE: "Earbud Comlink", COMLINKH: "Comlink", COMLINKHARD: "ShockHold Hardened Comlink", COMLINKL: "Comlink", COMMJAM: "Comm Jammer", COMMMEDMANIP: "Communications Media Manipulator", COMMSCRAM: "Comm Scrambler", COMSCAN: "Com-Scan", CONCESCAPEKIT: "Concealed Escape Kit", CONCREC: "Concealed Recorder", CONDUNIT: "Condenser Unit", CORTEXBOMB: "Cortex Bomb", CORWHISKEY: "Corellian Whiskey", CORWHISKEYCASE: "Corellian Whiskey", CRASH: "Crash Survival Kit", CREDITCLEAN: "Credit Cleaner", CULETIQUMAN: "Cultural Etiquette Manual", CUSTTOOL: "Custom Tool Kit", CYADRENAL: "Adrenal Implant", CYAND570: "Cyanoxis D-570", CYARMV: "Cybernetic Arms (Mod V and Mod VI)", CYARMVI: "Cybernetic Arms (Mod V and Mod VI)", CYBERCAVITY: "Cybernetic Cavity", CYBERDISGUISE: "Cyber Disguise", CYBRAIN: "Cybernetic Brain Implant", CYCYBERJACK: "Implanted Cyberjack", CYEYE: "Cybernetic Eyes", CYGANKCOMM: "Gank Comm Implant", CYIMARM: "Implant Armor", CYIMIM: "Immune Implant", CYLEGII: "Cybernetic Legs (Mod II and Mod III)", CYLEGIII: "Cybernetic Legs (Mod II and Mod III)", CYNEUROMACH: "Neuromachine Interface", CYREFLEX: "Cybernetic Reflexes", CYREPLIMB: "Prosthetic Replacement", CYREPORG: "Prosthetic Replacement", CYREPULSORFIST: "Repulsor Fist", CYRESPIR: "Cybernetic Respirator", CYRETINALTRACK: "Q-22 Retinal Tracker", CYSCANLIMB: "Cyberscanner Limb", CYWEPIMP: "Cybernetic Weapon Implant", CZ88ARM: "CZ-88 Heavy Loader Arm", DAIBENDU: "Dai Bendu Holocron", DATABRBO: "BlackOps Data Breaker", DATADEADDROP: "Data Dead Drop", DATAGOG: "Data Goggles", DATAPAD: "Datapad", DATASPIKE: "Dataspike", DEATHSTCARGO: "Death Sticks", DEATHSTDOSE: "Death Sticks", DEJARIK: "Dejarik Table", DEMONMASK: "Demon Mask", DEMOTOOL: "Demolitions Tool Kit", DENTOX: "Dendriton Toxin", DESTRO6CHARGE: "Destro-6 Demolition Charge", DH77HEADCOMM: "DH77 Headcomm", DIGITALLOCKPICK: "Digital Lockpick", DIOXIS: "Dioxis Gas", DIPLAUTH: "Diplomatic Authorization", DISASTERKIT: "Disaster Relief Kit", DISGU: "Disguise Kit", DRESSUNI: "Dress Uniform", DROIDTS: "TS-series Interrogation Droid", EBIN: "Electrobinoculars", ELB: "Electronic Lock Breaker", ELECSNARE: "Electro-Snare", EMP: "Emergency Medpac", ENTTOOL: "Entrenching Tool", EODKIT: "Explosive Ordnance Disposal (EOD) Kit", ERP: "Emergency Repair Patch", ESCCIR: "Escape Circuit", EVAPOWERSUIT: "EVA Powersuit", EXCAVKIT: "Loronar Corporation Excavator Precision Tool Kit", EXPJEWELRY: "Expensive Jewelry", EXPLIMP: "Explosive Implant", EXPLOSIVESBELT: "Explosives Belt", EXPLSHAC: "Explosive Shackles", FAB7000GEO: "Geoscanner", FIREPASTE: "Fire Paste", FLASHCAMPST: "Survival Equipment Inc. FlashFire Camp Stove", FNGRPRNTMSQ: "Fingerprint Masque", FOAMCAST: "Foamcast", FOODPREPSYS: "Food Preparation System", FORENKIT: "Forensics Investigation Kit", FORGETOOLS: "Forgery Tools", FRANGFP1: "Frangawl Force Powder", FUSLANT: "Fusion Lantern", FVT: "False Voice Transmitter", GARROTECHRONO: "Garrote Chrono", GLITTERCARGO: "Glitterstim", GLITTERDOSE: "Glitterstim", GLOWROD: "Glow Rod", GPS: "General Purpose Scanner", GRAVITYLOCK: "Gravity Lock", GUNJACK: "Gunjack Spice", GUNJACKCONT: "Gunjack Spice", HEALERKIT: "Healer's Kit", HID: "Holographic Image Disguiser", HNTGOGGLE: "Hunting Goggles", HOLO: "Holo-Messenger", HOLOBEAC: "HoloNet Homing Beacon", HOLODISGUISE: "Holographic Disguise Matrix", HOLOGHILLIE: "CX\u20132000 Holographic Ghillie Suit", HOLOGOGASTRO: "Hologoggles", HOLOGOGATHL: "Hologoggles", HOLOGOGCHARM: "Hologoggles", HOLOGOGCOERC: "Hologoggles", HOLOGOGCOMP: "Hologoggles", HOLOGOGCOOL: "Hologoggles", HOLOGOGCOORD: "Hologoggles", HOLOGOGCORE: "Hologoggles", HOLOGOGDECEP: "Hologoggles", HOLOGOGDISC: "Hologoggles", HOLOGOGEDU: "Hologoggles", HOLOGOGLEAD: "Hologoggles", HOLOGOGLORE: "Hologoggles", HOLOGOGMECH: "Hologoggles", HOLOGOGMED: "Hologoggles", HOLOGOGNEG: "Hologoggles", HOLOGOGOUT: "Hologoggles", HOLOGOGPERC: "Hologoggles", HOLOGOGPILOTPL: "Hologoggles", HOLOGOGPILOTSP: "Hologoggles", HOLOGOGRESIL: "Hologoggles", HOLOGOGSKUL: "Hologoggles", HOLOGOGSTEAL: "Hologoggles", HOLOGOGSURV: "Hologoggles", HOLOGOGSW: "Hologoggles", HOLOGOGUND: "Hologoggles", HOLOGOGVIGIL: "Hologoggles", HOLOGOGWARF: "Hologoggles", HOLOGOGXEN: "Hologoggles", HOLOMEGA: "Holo-Megacaster", HOLOSCANNER10: "Holoscanner", HOLOSCANNER100: "Holoscanner", HSCAN: "Hand Scanner", HYPSIGINTHSI280: "HSI\u2013280 Hyperwave Signal Interceptor", IMPACT100D: "Impact", IMPACTD: "Impact", INFRABINOCULARS: "Infrabinoculars", INFRABINOCULARSLR: "Infrabinoculars", INSIDEGUIDE: "Insider's Guide", INSTAMIST: "InstaMist Generator", INTEGPA: "Integrated Public Address System", INTTOOL: "VX\u2013A Intelligent Toolbox", IRONFIST: "Talisman of Iron Fists", JEDIUTILBELT: "Jedi Utility Belt", JIRIKKNIT: "Ji Rikknit", JIRIKKNITCONT: "Ji Rikknit", KAMPBODYGL: "Kamperdine Clothing Specialists Body Glove", KARRAK: "Karrak Spice", KARRAK100: "Karrak Spice", KNACKBOLT: "'Knack' Restraining Bolt", LANDOCAPEARMOIRE: "Lando Calrissian's Cape Armoire", LASANCHRON: "Lasan Chronicles of the Three", LEIADIPLOMATICWARDROBE: "Leia Organa's Diplomatic Wardrobe", LESAICARGO: "Lesai", LESAIDOSE: "Lesai", LIFESCANNER: "ILF\u20136500 Life\u2013form Scanner", LOADBEAR: "Load-Bearing Gear", LOCKHAND: "Lockbreaker Hand", LOCKPICKS: "Lockpicking Tools", LONGSIGHT1: "Longsight", LOWFEEDSCAN: "Low-Feedback Scanner", LUMAFLARE: "Luma Flare", MAGNACUFF: "MCI\u2013100 Magnacuffs", MAGNALOCK: "Magna-Lock Safe", MARCAN: "Marcan Herb", MARCANCONT: "Marcan Herb", MBIN: "Macrobinoculars", MECHDIAG: "Mechanical Dianoga", MEDAIDPATCH: "Med\u2013Aid Patch", MEDFOCUS: "Meditation Focus", MEDPAC: "Medpac", MEMSTIK: "Mem-Stik", MICRODRLIST: "Microdroid Listener", MILFIELDMAN: "Military Field Manual", MILMODBACK: "Modular Backpack Frame", MILTRAUMAPACK: "Military Traumapac", MINEDETECT: "Mine Detector", MODEL31STUN: "Model 31 Palm Stunner", MODEL40HOIST: "Model 40 Field Repulsor Hoist", MODPACK3: "Mk. III Modular Backpack", MONCALORGGILL: "Mon Calamari Organic Gill", MULTITOOLHAND: "Multi-Tool Hand", MUON100D: "Muon Gold", MUOND: "Muon Gold", NALAFROG: "Nala Tree Frog", NANNARIUM: "Nannarium Root", NANODROIDS: "Nano-droids", NETUPLINK: "Networked Slicing Uplink", NEURALREC: "Neural Recorder", NEUTPIX: "Neutron Pixie", NEUTPIX100: "Neutron Pixie", NULLCAINE: "Nullicaine", ORRECSTA: "OR-Series Tech Recycling Station", PAINDAMP: "Pain Damper", PERSTRANSPOND: "Personal Transponder", PHYSKIT: "Physician's Kit", PIONEERSQUADKIT: "Pioneer Squad Tool Kit", PLPROTREP: "Plasma Protein Replicator", PMVOICE: "Polis Massan Voicebox", POISONRING: "Poisoner's Ring", PORTPOWGEN: "Portable Power Generator", POWENTTOOL: "Powered Entrenching Tool", PRETPLAS: "Pretormin Plastent", PSF: "Personal Stealth Field", PSFMKIIIPOWFENCE: "PSF Mk III Power Fence", PTPLINK: "PTP Link", PX7HEATSENSOR: "PX-7 Heat Sensor", RAQUOR: "Raquor Venom", RELOAD: "Extra Reload", RELOADDET: "Extra Reload", REPCLAMP: "Repulsor Clamp", REPINSIG: "Republic Insignia", REPSEAL: "Republic Seal of Service", REPULSORASUNIT: "Repulsor Assist Unit", REPULTRAP: "Repulsor Trap", RESBOLT: "Restraining Bolt", RETINALIMP: "Retinal Implant", RIBRACK: "Ribbon Rack", RIDERASCEN: "'Rider' Ascension Pistol", RIDINGTACK: "Riding Tack", RYLL: "Ryll", RYLLCONT: "Ryll", RYSHCATE: "Ryshcate", SABACC: "Sabacc Deck", SABACCMARKED: "Marked Sabacc Deck", SALINEPUMP: "Saline Pump", SCANG: "Scanner Goggles", SCRAMBLEKEY: "Scramble Key", SE90STRUCTENGSCAN: "SE\u201390 Structural Engineering Scanner", SECCOLLAR: "Security Collar", SECSWEEP: "Security Sweeper", SEVIGSENS: "SE\u2013Vigilant Automated Sensor", SHADOWCLOAK: "Shadowcloak", SHIFTCOFFER: "Shift Coffer", SHIPSYSSCAN: "Shipboard Systems Scanner", SIGMODPAD: "Signature Modulation Pad", SIGNETRING: "Signet Ring", SKIFTER: "Skifter", SKIRTOPANOL: "Skirtopanol", SLEEPPACK: "Sleeppack", SLEIGHTBOXL: "Sleight Box", SLEIGHTBOXM: "Sleight Box", SLEIGHTBOXS: "Sleight Box", SLEIGHTBOXT: "Sleight Box", SLEIGHTBOXVL: "Sleight Box", SLIGEAR: "Slicer Gear", SOUNDDAMP: "Sound Dampener", SPACESU: "Spacesuit", SPDUFFEL: "Spacer's Duffel", SPECIESDB: "Species Database", SPMACBIN: "Sporting Macrobinoculars", SPRAYCAST: "Spray Plasto-Cast", STAG: "Surveillance Tagger", STIMCAF: "Stimcaf Powder", STIMPACK: "Stimpack", STIMSTICK: "Stimstick", STUNCOLOR: "Stun Collar", STUNCUFFS: "Stuncuffs", SULFINH10: "Sulfur Inhaler", SURGESWITCH: "Surge Override Switch", SURVEYBAG: "Surveyor's Bag", SURVEYEQUIP: "Surveyor's Equipment", SURVEYTOOLS: "Surveyor's Tools", SURVMESSKIT: "Survival Equipment Inc. 'Survivalist' Mess Kit", SURVSCAN: "Surveillance Scanner", SYMCOMM: "Symbol of Command", SYNOPTEACH: "Synoptic Teacher", TACNET: "TacNet Tactical Data Network", TALISBARDOTSPH: "The Bardottan Sphere", TALISCROWNVER: "The Crown of Verity", TALISDOLRINGSEED: "Dolina Ring Seeds", TALISDRAMORPH: "The Dram of Orphne", TALISEYESLAQ: "The Eyes of Laqasa", TALISGRIMSYC: "The Grimoire of Syclos the Lame", TALISTARAHELM: "Taradon's Helm", TALISTEAR: "Tear of the Elders", TENT: "Tent", THERMCL: "Thermal Cloak", THERMCUT: "Copora-Tech Thermal Cutter", THISSPUZ: "Thisspiasian Puzzle Rings", TOOLBELT: "Tool Belt", TOOLKIT: "Tool Kit", TOXDET: "Toxin Detector", TRACKGOG: "Tracker's Goggles", TRAINWEIGHT: "Training Weights", URBANCOMP: "Urban Compass", UTILBELT: "Utility Belt", VERGCHART: "Vergence Starchart", VERIDICATOR: "Veridicator 200", VERPBONDGAUNT: "Verpine Bond Gauntlets", VERPCOM: "Verpine Comlink", VERPHEADBAND: "Verpine Headband", VESSELIMP: "Vessel Implant", VIDVOXSCRAM: "Vid\u2013Vox Scrambler", VOCALEMUIMP: "Vocal Emulator Implant", VURKORB: "Vurk Meditation Orb", VUTALAMINE: "Vutalamine", WATERVAP: "GX-8 Water Vaporator", WATPUR: "Water Purifier", WEAPDETGOGGLE: "Weapon Detection Goggles", WEAPMAINT: "Weapon Maintenance Kit", WILDKIT: "Wilderness Survival Kit", WIZPOUCH: "Wizard Pouch", WJ880BLIND: "WJ-880 Blinding Helmet", WORKMAN: "Chiles-Zraii Foreman-series Owner's Workshop Manual", X5RDEMOKIT: "X5R Heavy Demolitions Kit", XV09: "XV-09 Chemical Restraint Harness", XV20VETKIT: "XV-20 Portable Veterinary Kit", YALADAI: "Yaladai Spice", YALADAI100: "Yaladai Spice", YARROCKCARGO: "Yarrock", YARROCKDOSE: "Yarrock" }, sigNodeNames: { ACTIVATIONDS: "Activation", ADDBOOSTNE: "Add Boost", ALWAYSGETMYMARKBASIC: "Always Get My Mark Base Ability", ALWAYSGETMYMARKCHANGESKILL1: "Change Skill: Underworld", ALWAYSGETMYMARKCHANGESKILL2: "Change Skill: Survival", ALWAYSGETMYMARKDESTINY: "Destiny", ALWAYSGETMYMARKINCREASEEFFECT1: "Increase Effect: Rival", ALWAYSGETMYMARKINCREASEEFFECT2: "Increase Effect: Nemesis", ALWAYSGETMYMARKINCREASERANGE: "Increase Range", ALWAYSGETMYMARKREDUCEDIFFICULTY: "Reduce Difficulty", ALWAYSGETMYMARKTAKEDOWN: "Takedown", BIGGERTHEYAREBASIC: "The Bigger They Are... Base Ability", BIGGERTHEYAREDESTINY: "Destiny", BIGGERTHEYAREDIFFICULTY: "Reduce Difficulty", BIGGERTHEYAREDURATION: "Duration", BIGGERTHEYARESALVO: "Ongoing Salvo", BIGGERTHEYARESILHOUETTE: "Increase Silhouette", BIGGERTHEYARESKILL1: "Change Skill (Survival)", BIGGERTHEYARESKILL2: "Change Skill (Athletics)", BOOSTALLIESDS: "Boost Allies", CHANGESCALENE: "Change Scale", CHANGESKILL1DS: "Change Skill (Coercion)", CHANGESKILL2DS: "Change Skill (Leadership)", CHANGESKILLNE: "Change Skill", COUNTERESPBASE: "Counterespionage Base Ability", COUNTERESPBOOST: "Add Boost", COUNTERESPDESTINY: "Destiny", COUNTERESPREDUCESETBACK: "Reduce Setback", COUNTERESPSKILL1: "Change Skill (Charm)", COUNTERESPSKILL2: "Change Skill (Negotiation)", COUNTERESPTURNAGENT: "Turn Agent", DEADLYREPADDSETBACK: "Add Setback", DEADLYREPASSOCIATION: "Deadly By Association", DEADLYREPBASE: "Deadly Reputation Base Ability", DEADLYREPDESTINY: "Destiny", DEADLYREPDURATION: "Increase Duration", DEADLYREPINCREASEEFFECT: "Increase Effect", DESTINYDS: "Destiny", DESTINYNE: "Destiny", DESTINYUF: "Destiny", DESTINYUI: "Destiny", DIPLOMATICSOLUTIONBASE: "Diplomatic Solution Base Ability", DISCERNMOTIVESUI: "Discern Motives", FATDUELBALANCE: "Cosmic Balance", FATDUELBASIC: "Fated Duel Base Ability", FATDUELDURATION: "Duration", FATDUELINSPIRE: "Inspiration", FATDUELREDUCEDIFF: "Reduce Difficulty", FATDUELSTANDFIRM: "Stand Firm", FREQUENCY: "Frequency", FREQUENCYUF: "Frequency", FREQUENCYUI: "Frequency", HARDERTHEYFALINCNUMBERL: "Increase Number", HARDERTHEYFALLBASE: "The Harder They Fall Base Ability", HARDERTHEYFALLCHANGESKILL: "Change Skill", HARDERTHEYFALLDESTINY: "Destiny", HARDERTHEYFALLFREQ: "Frequency", HARDERTHEYFALLIGNOREDEF: "Ignore Defenses", HARDERTHEYFALLREDUCEDIFF: "Reduce Difficulty", INCREASEEFFECTUF: "Increase Effect", INCREASEEFFNE: "Increase Effect", INCREASENUMBERUF: "Increase Number", INCREASENUMBERUI: "Increase Number", INCREASERANGEUF: "Increase Range", INSIGHTFULADDBOOST: "Add Boost", INSIGHTFULADDSKILL: "Additional Skills", INSIGHTFULBASIC: "Insightful Revelation Base Ability", INSIGHTFULDESTINY: "Destiny", INSIGHTFULDURATION: "Duration", INSIGHTFULINCEFF: "Increase Effect", INSIGHTFULREDDIFF: "Reduce Difficulty", INSIGHTFULSETBACK: "Reduce Setback", INVENTIVECREATIONBASIC: "Inventive Creation Base Ability", INVENTIVECREATIONDESTINY: "Destiny", INVENTIVECREATIONDIFF: "Reduce Difficulty", INVENTIVECREATIONRARITY: "Increase Rarity", INVENTIVECREATIONSCALE: "Change Scale", INVENTIVECREATIONSETBACK: "Reduce Setback", LEVERAGEUI: "Leverage", LOSADDBOOST: "Add Boost", LOSBASIC: "Last One Standing Base Ability", LOSDEST: "Destiny", LOSINCREASEEFFECT: "Increase Effect", LOSREDUCEDIFF: "Reduce Difficulty", LOSREDUCESETBACK: "Reduce Setback", MUCHTOLEARNBASIC: "Much to Learn Base Ability", MUCHTOLEARNCHANGESKILL1: "Change Skill: Leadership", MUCHTOLEARNCHANGESKILL2: "Change Skill: Knowledge", MUCHTOLEARNDESTINY: "Destiny", MUCHTOLEARNIMPROVE: "Improve Talent", MUCHTOLEARNINCREASENUMBER: "Increase Number", MUCHTOLEARNREDUCEDIFFICULTY: "Reduce Difficulty", MUCHTOLEARNSUPREME: "Supreme Talent", MYCITYBASIC: "My City Base Ability", MYCITYBOOSTSKILL1: "Boost Skill: Streetwise and Survival", MYCITYBOOSTSKILL2: "Boost Skill: Skulduggery and Stealth", MYCITYCHANGESKILL1: "Change Skill: Streetwise", MYCITYCHANGESKILL2: "Change Skill: Underworld", MYCITYCOVERUPGRADE: "Cover Upgrade", MYCITYDESTINY: "Destiny", MYCITYDOWNGRADE: "Downgrade", MYCITYREDUCEDIFFICULTY: "Reduce Difficulty", NARROWESCAPEBASE: "Narrow Escape Base Ability", PEERLESSINTERCEPACTIVATEQUAL: "Activate Quality", PEERLESSINTERCEPBASE: "Peerless Interception Base Ability", PEERLESSINTERCEPCRITCOUNT: "Critical Counter", PEERLESSINTERCEPDESTINY: "Destiny", PEERLESSINTERCEPEFFORTCOUNT: "Effortless Counter", PEERLESSINTERCEPINCFREQU: "Increase Frequency", PEERLESSINTERCEPINCREASEDUR: "Increase Duration", PEERLESSINTERCEPREDUCESTR: "Reduce Strain", PROPHECYBASE: "Prophecy Base Ability", PROPHECYDESTINY: "Destiny", PROPHECYDOOM: "Doom", PROPHECYFLOWOFUNIVERSE: "Flow of the Universe", PROPHECYRECUR: "Recurrence", PROPHECYREDUCEDIFF: "Reduce Difficulty", PROPHECYREDUCESETBACK: "Reduce Setback", PROPHECYSHAREDREV: "Shared Revelation", REDUCEDIFFICULTYDS: "Reduce Difficulty", REDUCEDIFFNE: "Reduce Difficulty", REDUCESBNE: "Reduce Setback", REDUCESETBACKDS: "Reduce Setback", ROUSORBASIC: "Rousing Oratory Base Ability", ROUSORBOOSTALLIES: "Boost Allies", ROUSORCHANGESKILL: "Change Skill: Discipline", ROUSORCHANGESKILL2: "Change Skill: Cool", ROUSORDESTINY: "Destiny", ROUSORRECOVERSTRAIN: "Recover Strain", ROUSORREDUCEDIFF: "Reduce Difficulty", ROUSORREDUCESETBACK: "Reduce Setback", ROUSORTURNINGPOINT: "Turning Point", SECRETUI: "Secret", SHAREDLUCKUF: "Shared Luck", SUDDISCADDBOOST: "Add Boost", SUDDISCBASIC: "Sudden Discovery Base Ability", SUDDISCCHANGESKILL: "Change Skill", SUDDISCDEST: "Destiny", SUDDISCFREQ: "Frequency", SUDDISCREDUCEDIFF: "Reduce Difficulty", SUDDISCREDUCESETBACK: "Reduce Setback", THISONEISMINEBASE: "This One is Mine Base Ability", THISONEISMINEDEST: "Destiny", THISONEISMINEDUR: "Duration", THISONEISMINEEVA: "Evasion", THISONEISMINEFREQ: "Frequency", THISONEISMINESIL: "Change Silhouette", UNEXPECTEDDEMISEBASIC: "Unexpected Demise Base Ability", UNEXPECTEDDEMISEDESTINY: "Destiny", UNEXPECTEDDEMISEDIFFICULTY: "Reduce Difficulty", UNEXPECTEDDEMISEDURATION: "Duration", UNEXPECTEDDEMISESETBACK: "Reduce Setback", UNEXPECTEDDEMISESKILL: "Change Skill", UNMATCHAUTHBASIC: "Unmatched Authority Base Ability", UNMATCHAUTHDESTINY: "Destiny", UNMATCHAUTHDURATION: "Duration", UNMATCHAUTHENDURANCE: "Endurance", UNMATCHAUTHFIRMRESOLVE: "Firm Resolve", UNMATCHAUTHINCREASEEFFECT: "Increase Effect: Remove Setback", UNMATCHAUTHINCREASEEFFECT2: "Increase Effect: Reduce Difficulty", UNMATCHAUTHMASSCOMBAT: "Mass Combat", UNMATCHEDCALIBRATIONACUMEN: "Shared Acumen", UNMATCHEDCALIBRATIONBASIC: "Unmatched Calibration Base Ability", UNMATCHEDCALIBRATIONDESTINY: "Destiny", UNMATCHEDCALIBRATIONFREQUENCY: "Frequency", UNMATCHEDCALIBRATIONNUMBER: "Increase Number", UNMATCHEDCALIBRATIONOPTIMIZE: "Optimization", UNMATCHEDCALIBRATIONRISK: "Minimize Risk", UNMATCHEDCALIBRATIONSETBACK: "Remove Setback", UNMATCHEDCOURAGEBASIC: "Unmatched Courage Base Ability", UNMATCHEDCOURAGEDURATION: "Duration", UNMATCHEDCOURAGEEFFECT: "Increase Effect", UNMATCHEDCOURAGEFINISH: "Finish the Job", UNMATCHEDCOURAGESURVIVOR: "Survivor", UNMATCHEDCOURAGETHROUGH: "See It Through", UNMATCHEDCOURAGETOUGH: "Too Tough To Die", UNMATCHEDDESTINYBASE: "Unmatched Destiny Base Ability", UNMATCHEDDESTINYDESTINY: "Destiny", UNMATCHEDDESTINYFREQUENCY: "Frequency", UNMATCHEDDESTINYINCREASENUMBER: "Increase Number", UNMATCHEDDESTINYSHAREDDESTINY: "Shared Destiny", UNMATCHEDDESTINYUNLEASHEDPOWER: "Unleashed Power", UNMATCHEDDEVASTATIONBASIC: "Unmatched Devastation Base Ability", UNMATCHEDDEVASTATIONDRAWANDFIRE: "Draw and Fire", UNMATCHEDDEVASTATIONIMPROVEMOBILITY: "Improve Mobility", UNMATCHEDDEVASTATIONINCREASENUMBER: "Increase Number", UNMATCHEDDEVASTATIONREMOVESETBACK: "Remove Setback", UNMATCHEDDEVASTATIONTARGETPRIORITY: "Target Priority", UNMATCHEDFEROCITYBASE: "Unmatched Ferocity Base Ability", UNMATCHEDFEROCITYCHANGETARGET: "Change Target", UNMATCHEDFEROCITYDESTINY: "Destiny", UNMATCHEDFEROCITYREDUCECONFLICT: "Reduce Conflict", UNMATCHEDFEROCITYREDUCESTRAIN: "Reduce Strain", UNMATCHEDFEROCITYSKILL1: "Change Skill - Brawl", UNMATCHEDFEROCITYSKILL2: "Change Skill - Lightsaber", UNMATCHEDINGENADDBOOST: "Add Boost", UNMATCHEDINGENBASE: "Unmatched Ingenuity Base Ability", UNMATCHEDINGENDESTINY: "Destiny", UNMATCHEDINGENDURATION: "Duration", UNMATCHEDINGENQUALITY: "Quality (Breach)", UNMATCHEDINGENQUALITY2: "Quality (Concussive)", UNMATCHEDINGENREDUCEDIFF: "Reduced Difficulty", UNMATCHEDINSIGHTBASE: "Unmatched Insight Base Ability", UNMATCHEDNEGOTIATIONADDTRIUMPH: "Add Triumph", UNMATCHEDNEGOTIATIONBASIC: "Unmatched Negotiation Base Ability", UNMATCHEDNEGOTIATIONDESTINY: "Destiny", UNMATCHEDNEGOTIATIONDURATION: "Duration", UNMATCHEDNEGOTIATIONINCREASEEFFECT: "Increase Effect", UNMATCHEDNEGOTIATIONINCREASERANGE: "Increase Range", UNMATCHEDNEGOTIATIONREMOVESETBACK: "Remove Setback", UNMATCHEDPURSUITBASIC: "Unmatched Pursuit Base Ability", UNMATCHEDPURSUITDESTINY: "Destiny", UNMATCHEDPURSUITDURATION: "Duration", UNMATCHEDPURSUITENDURANCE: "Endurance", UNMATCHEDPURSUITFREQUENCY: "Frequency", UNMATCHEDPURSUITMANEUVER: "Maneuver", UNMATCHEDPURSUITRANGE: "Increase Range", UNMATCHEDSURVBASE: "Unmatched Survivability Base Ability", UNMATCHEDSURVDEST: "Destiny", UNMATCHEDSURVDUR: "Durability", UNMATCHEDSURVDURA: "Duration", UNMATCHEDSURVFREQ: "Frequency", UNMATCHEDSURVREINF: "Reinforcement", UNMATCHEDSURVSIL: "Change Silhouette", UNMATCHEDTEAMBASE: "Unmatched Teamwork Base Ability", UNMATCHEDTEAMCAMARADERIE: "Camaraderie", UNMATCHEDTEAMDESTINY: "Destiny", UNMATCHEDTEAMINCREASERANGE: "Increase Range", UNMATCHEDTEAMINCREASESUC: "Increase Effect:  Success", UNMATCHEDTEAMINCREASESUCADV: "Increase Effect:  Success and Advantage", UNMATCHEDTEAMINCREASETRI: "Increase Effect:  Triumph", UNMATCHEDTEAMREMSETBACK: "Remove Setback", UNMATCHEDTRADEBASE: "Unmatched Tradecraft Base Ability", UNMATCHEDTRADEDESTINY: "Destiny", UNMATCHEDTRADEINCREASEEFFECT1: "Increase Effect (Setback)", UNMATCHEDTRADEINCREASEEFFECT2: "Increase Effect (Challenge)", UNMATCHEDTRADEINCREASENUMBER: "Increase Number", UNMATCHEDTRADESKILL1: "Change Skill (Stealth)", UNMATCHEDTRADESKILL2: "Change Skill (Skulduggery)", UNMATCHEDVIGILANCEALWAYSALERT: "Always Alert", UNMATCHEDVIGILANCEBASIC: "Unmatched Vigilance Base Ability", UNMATCHEDVIGILANCECOMBATPREPARATION: "Combat Preparation", UNMATCHEDVIGILANCECOMBATREADINESS: "Combat Readiness", UNMATCHEDVIGILANCEDESTINY: "Destiny", UNMATCHEDVIGILANCEDURATION: "Duration", UNMATCHEDVIGILANCEGROUPPREPARATION: "Group Preparation", UNMATCHEDVIGILANCEGROUPVIGILANCE: "Group Vigilance", UNMATCHEXPDESTINY: "Destiny", UNMATCHEXPERT: "Unmatched Expertise Base Ability", UNMATCHEXPERTACT: "Activation", UNMATCHEXPERTACT2: "Activation", UNMATCHEXPERTREDDIFF: "Reduce Difficulty", UNMATCHEXPERTREDDIFF2: "Reduce Difficulty", UNMATCHEXPERTREDSETBK: "Reduce Setback", UNMATCHEXPERTSUPRED: "Superior Reduction", UNMATCHFORTUNEBASE: "Unmatched Fortune Base Ability", UNMATCHHEROBASIC: "Unmatched Heroism Base Ability", UNMATCHHERODESTINY: "Destiny", UNMATCHHERODURATION: "Duration", UNMATCHHEROENDURANCE: "Endurance", UNMATCHHEROFREQUENCY: "Frequency", UNMATCHHERORANGE: "Increase Range", UNMOBBASIC: "Unmatched Mobility Base Ability", UNMOBDEST: "Destiny", UNMOBDUR: "Duration", UNMOBFREEMAN: "Free Maneuver", UNMOBMDEF: "Melee Defense", UNMOBRDEF: "Ranged Defense", UNPROTADDRED: "Additional Reduction", UNPROTALLY: "Protect Ally", UNPROTBASIC: "Unmatched Protection Base Ability", UNPROTDEST: "Destiny", UNPROTDURATION: "Duration", UNPROTSOAK: "Soak" }, signatures: { ALWAYSGETMYMARK: "Always Get My Mark", BIGGERTHEYARE: "The Bigger They Are", COUNTERESPIONAGE: "Counterespionage", DEADLYREP: "Deadly Reputation", DIPLOMATICSOL: "Diplomatic Solution", FATDUEL: "Fated Duel", HARDERTHEYFALL: "The Harder They Fall", INSIGHTREVEL: "Insightful Revelation", INVENTIVECREATION: "Inventive Creation", LOS: "Last One Standing", MUCHTOLEARN: "Much to Learn", MYCITY: "My City", NARROWESCAPE: "Narrow Escape", PEERLESSINTERCEP: "Peerless Interception", PROPHECY: "Prophecy", ROUSOR: "Rousing Oratory", SUDDENDISC: "Sudden Discovery", THISONEISMINE: "This One is Mine", UNEXPECTEDDEMISE: "Unexpected Demise", UNINS: "Unmatched Insight", UNMATCHEDAUTH: "Unmatched Authority", UNMATCHEDCALIBRATION: "Unmatched Calibration", UNMATCHEDCOURAGE: "Unmatched Courage", UNMATCHEDDESTINY: "Unmatched Destiny", UNMATCHEDDEVASTATION: "Unmatched Devastation", UNMATCHEDFEROCITY: "Unmatched Ferocity", UNMATCHEDFORTUNE: "Unmatched Fortune", UNMATCHEDINGEN: "Unmatched Ingenuity", UNMATCHEDNEGOTIATIONS: "Unmatched Negotiation", UNMATCHEDPURSUIT: "Unmatched Pursuit", UNMATCHEDSURV: "Unmatched Survivability", UNMATCHEDTEAMWORK: "Unmatched Teamwork", UNMATCHEDTRADECRAFT: "Unmatched Tradecraft", UNMATCHEDVIGILANCE: "Unmatched Vigilance", UNMATCHEXPERT: "Unmatched Expertise", UNMATCHHERO: "Unmatched Heroism", UNMOB: "Unmatched Mobility", UNPROT: "Unmatched Protection" }, specTrees: { ADVISOR: ["PLAUSDEN", "KNOWSOM", "GRIT", "KILL", "TOUGH", "KNOWSOM", "KNOWPOW", "NOBFOOL", "GRIT", "SMOOTHTALK", "SMOOTHTALK", "PLAUSDEN", "NOBFOOL", "NATCHARM", "CONTPLAN", "SENSDEMO", "DEDI", "STNERV", "FORCERAT", "SENSEADV"], ADVOCATE: ["PLAUSDEN", "NOBFOOL", "GRIT", "CONF", "DISCREDIT", "PLAUSDEN", "SUPPEVI", "NOBFOOL", "TWISTWORD", "PLAUSDENIMP", "GRIT", "ENCWORD", "PLAUSDEN", "GRIT", "SUPPEVI", "GRIT", "BLACKMAIL", "DEDI", "INTERJECT", "CONTPLAN"], AGGRES: ["INTIM", "PLAUSDEN", "GRIT", "TOUGH", "FEARSOME", "INTIM", "PREYWEAK", "SENSEADV", "FEARSOME", "TERRIFY", "CRIPV", "TOUGH", "GRIT", "TERRIFYIMP", "PREYWEAK", "HERO", "FORCERAT", "FEARSOME", "DEDI", "AAO"], AGITATOR: ["PLAUSDEN", "NOBFOOL", "GRIT", "INTIM", "STRSMART", "STRSMART", "CONV", "INTIM", "CONV", "PLAUSDEN", "SCATH", "GRIT", "NATENF", "NOBFOOL", "SCATHIMP", "INTIM", "INTIM", "DEDI", "SCATHSUP", "INCITE"], ALCHEMIST: ["GRIT", "STIMSPEC", "RESEARCH", "BLO", "RESEARCH", "STIMAP", "ALCARTS", "GRIT", "STIMSPEC", "BLO", "BLOIMP", "TRANSMOG", "STIMAPIMP", "KNOWHEAL", "GRIT", "ALCARTS", "FORCERAT", "IDING", "DEDI", "IMPCONC"], AMBASSADOR: ["INDIS", "KILL", "NOBFOOL", "CONF", "INDIS", "GRIT", "GRIT", "DODGE", "KILL", "INSPRHET", "STNERV", "CONF", "INSPRHETIMP", "INTENSPRE", "WORKLIKECHARM", "DODGE", "INSPRHETSUP", "NATCHARM", "DEDI", "SIXSENSE"], ANALYST: ["RESEARCH", "KNOWSPEC", "COD", "TECHAPT", "VALFACT", "RESEARCH", "SUPPEVI", "GRIT", "KNOWSPEC", "RESEARCHIMP", "COD", "ENCCOMM", "GRIT", "KNOWALL", "KNOWSPEC", "NATPRO", "DEDI", "KNOWSPEC", "THORASS", "STRGEN"], ARBITER: ["SENSDEMO", "SAVVYNEG", "GRIT", "NOBFOOL", "GRIT", "CONGENIAL", "TOUGH", "REFLECT", "SAVVYNEG", "NOBFOOL", "PARRY", "SUNDERIMP", "CALMAURA", "CRUCPOINT", "SAVVYNEG", "REFLECT", "FORCERAT", "SAVVYNEGIMP", "DEDI", "AGGRNEG"], ARCHEOLOGIST: ["WELLROUND", "HARDHD", "RESEARCH", "GRIT", "DURA", "TOUGH", "RESOLVE", "KNOWSPEC", "STUNBL", "KNOCK", "RESPSCHOL", "RESEARCH", "HARDHD", "ENDUR", "GRIT", "KNOWSPEC", "PIN", "DEDI", "RESPSCHOL", "MUSEUMWORTHY"], ARMORER: ["GRIT", "TOUGH", "GEARHD", "INVENT", "SABERTHROW", "ARM", "GRIT", "GEARHD", "TOUGH", "ARMIMP", "INVENT", "MENTTOOLS", "COMPTECH", "TINK", "FALLAVAL", "ARMSUP", "FORCERAT", "IMBUEITEM", "REINITEM", "DEDI"], ARTISAN: ["SOLREP", "FINETUN", "MENTTOOLS", "TECHAPT", "GRIT", "SOLREP", "FINETUN", "GRIT", "INVENT", "IMBUEITEM", "NATTIN", "DEFSLI", "SOLREP", "FORCERAT", "DEFSLI", "MENTFOR", "MASTART", "INTUITIMP", "DEDI", "COMPTECH"], ASCETIC: ["PHYSTRAIN", "CONF", "GRIT", "GRIT", "GRIT", "FORCEPROT", "GRIT", "GOWITHOUT", "MEDTRANCE", "SLIPMIND", "INTENSFOC", "PHYSTRAIN", "CONF", "MINDBLEED", "FORCEPROT", "IRONSOUL", "DEDI", "GRIT", "EMPTYSOUL", "FORCERAT"], ASSAS: ["GRIT", "LETHALBL", "STALK", "DODGE", "PRECAIM", "JUMP", "QUICKST", "QUICKDR", "TARGBL", "STALK", "LETHALBL", "ANAT", "STALK", "SNIPSHOT", "DODGE", "LETHALBL", "PRECAIM", "DEADACC", "DEDI", "MASSHAD"], ATARU: ["CONDITIONED", "PARRY", "JUMP", "QUICKDR", "DODGE", "REFLECT", "ATARU", "QUICKST", "QUICKST", "REFLECT", "PARRY", "PARRYIMP", "DODGE", "HAWKSWOOP", "SABERSW", "CONDITIONED", "PARRY", "DEDI", "SABERTHROW", "BAL"], BEASTRIDER: ["FORAG", "TOUGH", "OUTDOOR", "BEASTWRANG", "OUTDOOR", "EXTRACK", "TOUGH", "EXHANDLER", "EXTRACK", "BEASTWRANG", "LETSRIDE", "GRIT", "SPURIMP", "SPUR", "NATOUT", "EXHANDLER", "SPURSUP", "DEDI", "GRIT", "SOOTHTONE"], BGMHUNTER: ["FORAG", "GRIT", "STALK", "OUTDOOR", "TOUGH", "OUTDOOR", "CONF", "SWIFT", "STALK", "NATHUN", "EXTRACK", "HEIGHT", "GRIT", "HUNTERQUARRY", "QUICKST", "EXTRACK", "BRNGITDWN", "HUNTQIMP", "DEDI", "SUPREF"], BODYGUARD: ["TOUGH", "BAR", "DURA", "GRIT", "BOD", "HARDHD", "BAR", "BRA", "BOD", "SIDESTEP", "DEFSTA", "BRA", "ENDUR", "SIDESTEP", "DEFSTA", "HARDHD", "DEDI", "BAR", "TOUGH", "HARDHDIMP"], CHARMER: ["SMOOTHTALK", "INSPRHET", "KILL", "GRIT", "KILL", "INSPRHETIMP", "CONGENIAL", "PLAUSDEN", "DISARMSMILE", "WORKLIKECHARM", "DISARMSMILE", "GRIT", "SMOOTHTALK", "CONGENIAL", "JUSTKID", "INTENSPRE", "NATCHARM", "DEDI", "DONTSHOOT", "RESOLVE"], CLONEARC: ["TOUGH", "GRIT", "PHYSTRAIN", "CONDITIONED", "CLANKILL", "QUICKST", "KNOCK", "POINTBL", "TOUGH", "SWIFT", "POINTBL", "GUNSBLAZING", "QUICKST", "GRIT", "CLANKILL", "NATCOMM", "GETDROP", "TACTEVA", "DEDI", "RAPIDFIRE"], CLONECOM: ["GRIT", "COMMPRES", "RESEARCH", "TOUGH", "CLANKILL", "INGRAINLOY", "CLEVCOMM", "GRIT", "FIRSTBRO", "COMMPRES", "ENDURPRES", "FORMTACT", "FIRSTBRO", "STNERV", "TACTPLAN", "FORMTACTIMP", "ATANYCOST", "DEDI", "OUTMAN", "PRACSTRAT"], CLONEOFF: ["PRIMEPOS", "GRIT", "GRIT", "COM", "TACTADV", "COM", "FIRSTBRO", "CLANKILL", "PRIMEPOS", "COORDASS", "COORDASS", "TOUGH", "FLDCOMM", "TACTADVIMP", "FIRSTBRO", "SCRAPEM", "FLDCOMMIMP", "DEDI", "SCRAPEMIMP", "FORREP"], CLONEPIL: ["LETSRIDE", "FIRESUP", "GRIT", "GRIT", "HIGHGTRAIN", "CLANKILL", "HIGHGTRAIN", "SKILLJOCK", "ASSAULTDR", "TRICK", "FULLTH", "BARREL", "FIRESUP", "NATOP", "BARRELIMP", "BARRELSUP", "MISSCRIT", "DEDI", "MASPIL", "TOUGH"], CLONETRO: ["GRIT", "PHYSTRAIN", "TOUGH", "BRA", "SUPPRFIRE", "CLANKILL", "BRA", "TOUGH", "ARM", "DEADACC", "SUPPRFIRE", "BRAIMP", "TOUGH", "CLANKILL", "ENDUR", "BRASUP", "ARMIMP", "NATTROOP", "DEDI", "LATTHINK"], CLONEVET: ["OUTDOOR", "GRIT", "TOUGH", "QUICKDR", "COMBATVET", "TOUGH", "CLANKILL", "RAPREA", "GRIT", "LETHALBL", "CLANKKILLIMP", "COMBATVET", "MULTOPP", "RAPREA", "KNOWNPROG", "LETHALBL", "SIXSENSE", "SURVINST", "KNOWNPROGIMP", "DEDI"], COLOSSUS: ["TOUGH", "DURA", "HARDHD", "GRIT", "TOUGH", "DURA", "HARDHD", "GRIT", "TOUGH", "DURA", "HEADBUTT", "ENDUR", "TOUGH", "UNSTOP", "HARDHDIMP", "INDWILL", "TOUGHIMP", "HERO", "DEDI", "POWPAIN"], COMMANDO: ["PHYSTRAIN", "GRIT", "TOUGH", "POINTBL", "TOUGH", "DURA", "PHYSTRAIN", "STRONG", "BLO", "ARM", "NATOUT", "FERSTR", "TOUGH", "HERO", "DURA", "KNOCK", "ARMIMP", "DEDI", "UNSTOP", "FERSTR"], COMMODORE: ["SOLREP", "COM", "RAPREA", "GALMAP", "KNOWSCH", "COMMPRES", "GRIT", "FAMSUNS", "SOLREP", "COM", "RAPREA", "GALMAP", "HOLDTOG", "COMMPRES", "GRIT", "MASSTAR", "SOLREP", "FIRECON", "DEDI", "GALMAP"], COURIER: ["INDIS", "SHORTCUT", "WELLTRAV", "PILOTTRAIN", "HIDD", "SWIFT", "SECWIND", "GRIT", "GRIT", "INDIS", "FREERUN", "SHORTCUT", "HIDDIMP", "HIDD", "INDISIMP", "SECWIND", "INCITEDIST", "DEDI", "LOSETHEM", "NATATHL"], CYBERTECH: ["CYBERNETICIST", "MOREMACH", "ENGREDUN", "TOUGH", "EYEDET", "TOUGH", "ENERGTRANS", "CYBERNETICIST", "OVERCHARGE", "MOREMACH", "DURA", "SURG", "OVERCHARGEIMP", "UTIL", "MOREMACH", "SURG", "MOREMACH", "DURA", "OVERCHARGESUP", "DEDI"], DEATHWATCHWARRIOR: ["TOUGH", "INTIM", "CONDITIONED", "GRIT", "ARM", "SIDESTEP", "JUMP", "JETPEXP", "INTIM", "POINTBL", "SIDESTEP", "POINTBL", "ARMIMP", "CONDITIONED", "HITANDRUN", "DEATHABOVE", "DEDI", "TOTHEDEATH", "SIDESTEPIMP", "MOMENTUM"], DEMOLITIONIST: ["PWRBLST", "GRIT", "SELDETON", "STEADYNERVES", "TOUGH", "TIME2GO", "PWRBLST", "GRIT", "ENDUR", "TIME2GOIMP", "STEADYNERVES", "RAPREA", "IMPDET", "PWRBLST", "GRIT", "SELDETON", "IMPDETIMP", "DEDI", "MASGREN", "SELDETON"], DOCTOR: ["SURG", "BACT", "GRIT", "RESOLVE", "STIMAP", "GRIT", "SURG", "RESOLVE", "SURG", "GRIT", "BACT", "PRESPNT", "STIMAPIMP", "NATDOC", "TOUGH", "ANAT", "STIMAPSUP", "MASDOC", "DEDI", "DODGE"], DRIVER: ["FULLTH", "ALLTERDRIV", "FINETUN", "GEARHD", "GRIT", "SKILLJOCK", "RAPREA", "GRIT", "FULLTHIMP", "TRICK", "FINETUN", "TOUGH", "DEFDRI", "SKILLJOCK", "NATDRIV", "GEARHD", "FULLTHSUP", "FULLSTOP", "MASDRIV", "DEDI"], DROIDSPEC: ["DESFLAW", "SPKBIN", "GRIT", "TOUGH", "HIDD", "COMBATPROG", "REPPATCHSPEC", "GEARHD", "GEARHD", "MACHMEND", "HIDD", "SPKBIN", "DESFLAW", "DESPREP", "MACHMEND", "GRIT", "REPPATCHSPEC", "MASTART", "REROUTEPROC", "DEDI"], DROIDTECH: ["MACHMEND", "HIDD", "SPKBIN", "GRIT", "DEFTMAKER", "EYEDET", "GRIT", "SPKBIN", "GRIT", "SPKBINSUP", "SPKBINIMP", "HIDD", "REDUNSYS", "MACHMEND", "SPKBIN", "DEFTMAKER", "EYEDET", "REROUTEPROC", "DEDI", "MACHMEND"], ENFORCER: ["TOUGH", "INTIM", "FEARSOME", "STRSMART", "DURA", "STUNBL", "NATENF", "TALKTALK", "INTIM", "DEFSTA", "TOUGH", "LOOM", "SECWIND", "STRSMART", "WALKWALK", "INTIM", "FEARSOME", "DEDI", "BLA", "FEARSOME"], ENTREPRENEUR: ["SOUNDINV", "PLAUSDEN", "RAPREC", "GRIT", "RAPREC", "WHEEL", "SOUNDINV", "WHEEL", "GREASE", "THROWCRED", "BOUGHT", "SOUNDINV", "SOUNDINV", "TOUGH", "MASMERC", "KNOWSOM", "NATMERCH", "INTENSFOC", "DEDI", "SOUNDINV"], EXECUTIONER: ["GRIT", "QUICKST", "TOUGH", "QUICKDR", "MINDMAT", "HUNTERQUARRY", "GRIT", "LETHALBL", "LETHALBL", "HUNTQIMP", "QUICKST", "PRECAIM", "TERRKILL", "PRECAIM", "MARKDEATH", "DEATHBLOW", "LETHALBL", "ESSENKILL", "FORCERAT", "DEDI"], FIGUREHEAD: ["GRIT", "RESOLVE", "CONF", "COM", "COM", "INSPRHET", "CALMCOMM", "GRIT", "COMMPRES", "GRIT", "INSPRHETIMP", "POSSPIN", "RESOLVE", "CONF", "CONFIMP", "COMMPRES", "INTENSPRE", "NATLEAD", "DEDI", "COMMPRESIMP"], FORCEADHERENT: ["RESOLVE", "DISCLORE", "GRIT", "PUSHASIDE", "DISCLORE", "ASFORCEWILLS", "PRECSTR", "EXTREACH", "CONF", "HARDHD", "CONF", "DODGE", "DISCSOUL", "GRIT", "DODGE", "RESOLVE", "FORCEWILL", "SUPREF", "SIXSENSE", "DEDI"], FORCEOUTCAST: ["UNCANREAC", "SENSDEMO", "GRIT", "UNCANSENS", "QUICKDR", "QUICKST", "DISOR", "SECRETFORCE", "DISOR", "PREYWEAK", "RENFORM", "PARRY", "PREYWEAK", "SORRYMESS", "PARRY", "REFLECT", "DEDI", "RAVAGE", "GRIT", "FORCERAT"], FORCESENSITIVEEMERGENT: ["INSIGHT", "UNCANSENS", "INDIS", "GRIT", "UNCANREAC", "TOUGH", "SLEIGHTMIND", "SLEIGHTMIND", "UNCANSENS", "UNCANREAC", "GRIT", "INDIS", "TOUGH", "SENSDANG", "TOUCH", "BAL", "INVIG", "FORCEWILL", "FORCERAT", "DEDI"], FORCESENSITIVEEXILE: ["UNCANSENS", "INSIGHT", "FORAG", "UNCANREAC", "CONV", "OVEREM", "INTENSFOC", "QUICKDR", "SENSDANG", "SENSDEMO", "BAL", "TOUCH", "STRSMART", "UNCANSENS", "UNCANREAC", "STRSMART", "SIXSENSE", "FORCERAT", "DEDI", "SUPREF"], FRINGER: ["GALMAP", "STRSMART", "RAPREC", "STRSMART", "SKILLJOCK", "GALMAP", "GRIT", "TOUGH", "MASSTAR", "DEFDRI", "RAPREC", "DURA", "RAPREC", "JUMP", "GRIT", "KNOCK", "DEDI", "TOUGH", "DODGE", "DODGE"], GADG: ["BRA", "TOUGH", "INTIM", "DEFSTA", "SPARECL", "JURY", "POINTBL", "DISOR", "TOUGH", "ARM", "NATENF", "STUNBL", "JURY", "TINK", "DEADACC", "STUNBLIMP", "INTIM", "DEDI", "ARMIMP", "CRIPV"], GAMBLER: ["CONV", "GRIT", "TOUGH", "UPANTE", "GRIT", "SECCHANCE", "DEDI", "DOUBLEORNOTHINGSUP", "SECCHANCE", "CONV", "FORTFAVORBOLD", "NATROG", "UPANTE", "UPANTE", "CLEVERSOLN", "SECCHANCE", "DOUBLEORNOTHING", "SMOOTHTALK", "NATNEG", "DOUBLEORNOTHINGIMP"], GENERAL: ["GRIT", "COMMPRES", "COM", "TOUGH", "PARRY", "FALLBACK", "STANDFIRM", "REFLECT", "PREEMPTINTER", "COMMPRES", "ENHLEAD", "GRIT", "TOUGH", "INSPIRKILL", "NATCHAMP", "STANDFIRMIMP", "DEDI", "KNOWSTR", "FORCERAT", "EXEMPREP"], GUNNER: ["DURA", "GRIT", "OVERDEF", "DEPSHOT", "TOUGH", "BRA", "SPARECL", "TRUEAIM", "DURA", "ENDUR", "JURY", "OVERDEF", "TOUGH", "ENDUR", "BRA", "EXHPORT", "HERO", "JURY", "DEDI", "TRUEAIM"], GUNSLINGER: ["GRIT", "QUICKST", "RAPREA", "QUICKDR", "LETHALBL", "GRIT", "QUICKST", "QUICKDRIMP", "TOUGH", "CALLEM", "DODGE", "SORRYMESS", "CONF", "LETHALBL", "GUNSBLAZING", "RAPREA", "DEDI", "SPITFIRE", "NATMAR", "DEADACC"], HEALER: ["SURG", "HEALTRANCE", "RAPREC", "PHYSICIAN", "PHYSICIAN", "PHYSICIAN", "GRIT", "HEALTRANCE", "HEALTRANCE", "GRIT", "KNOWHEAL", "RAPREC", "SURG", "HEALTRANCEIMP", "CALMAURA", "TOUGH", "DEDI", "NATDOC", "FORCERAT", "CALMAURAIMP"], HEAVY: ["BURLY", "BAR", "GRIT", "TOUGH", "BAR", "BRA", "SPARECL", "DURA", "SIDESTEP", "BURLY", "HERO", "TOUGH", "BRA", "BAR", "RAINDEATH", "HEROICRES", "BURLY", "DEDI", "ARM", "HEAVYHITTER"], HERMIT: ["FORAG", "SOOTHTONE", "GRIT", "ONENAT", "CONDITIONED", "GRIT", "MENACE", "ANIMALBOND", "ENDUR", "CONDITIONED", "SURVFIT", "GRIT", "FORCERAT", "ANIMALBONDIMP", "HARASS", "FORCECONN", "GRIT", "NATOUT", "FORCERAT", "SHROUD"], HOTSHOT: ["SHORTCUT", "HIGHGTRAIN", "SKILLJOCK", "GRIT", "SECCHANCE", "GRIT", "SHORTCUT", "HIGHGTRAIN", "DEAD", "HIGHGTRAIN", "GRIT", "INTENSPRE", "SECCHANCE", "CORSEND", "KOITURN", "GRIT", "DEADIMP", "CORSENDIMP", "DEDI", "SHOWBOAT"], HUNTER: ["RAPREC", "HUNT", "EXTRACK", "TOUGH", "TOUGH", "EXTRACK", "HUNT", "UNCANSENS", "SIDESTEP", "KEENEYED", "NATHUN", "UNCANREAC", "RAPREC", "SOFTSP", "SIXSENSE", "RAPREC", "SIDESTEP", "DEDI", "INTUITSHOT", "FORCERAT"], IMPERIALACADEMYCADET: ["GRIT", "VEHTRAIN", "CONDITIONED", "KNOWSPEC", "KNOWENEMY", "BYBOOK", "DEFDRI", "TACTTRAIN", "FORMTACT", "COM", "FULLTH", "KNOWSCH", "FORMTACTIMP", "BYBOOK", "CONDITIONED", "KNOWSPEC", "NATSCH", "TARGFIRE", "BYBOOK", "DEDI"], INFILTRATOR: ["GRIT", "DODGE", "FRENZ", "DEFSTA", "STUNBL", "GRIT", "SOFTSP", "JUMP", "KNOCK", "FRENZ", "GRIT", "DODGE", "NATBRAW", "TOUGH", "STUNBLIMP", "DEFSTA", "DEDI", "CLEVERSOLN", "MASSHAD", "NATROG"], INSTRUCTOR: ["CONDITIONED", "PHYSTRAIN", "BOD", "GRIT", "TOUGH", "ENCWORD", "CONDITIONED", "STIMSPEC", "PHYSTRAIN", "MASINST", "BOD", "BODIMP", "FLDCOMM", "GRIT", "STIMSPEC", "TOUGH", "FLDCOMMIMP", "NATINST", "THATHOWDONE", "DEDI"], INTERROGATOR: ["INTIM", "GRIT", "SURG", "NOBFOOL", "BADCOP", "GRIT", "SURG", "GOODCOP", "RESISTQUEST", "BADCOP", "NOBFOOL", "KNOWWEAK", "RESISTQUESTIMP", "INTIM", "KNOWWEAK", "KNOWWEAKIMP", "PRESPNT", "EXHAUSTQUEST", "MADEYOUTALK", "DEDI"], INVESTIGATOR: ["STRSMART", "KEENEYED", "UNCANSENS", "GRIT", "TALKTALK", "GRIT", "STRSMART", "TOUGH", "TOUGH", "KEENEYED", "STRSMART", "RECSCENE", "SENSEADV", "UNRELSKEP", "CLEVERSOLN", "SENSESCENE", "VALFACT", "DEDI", "STRSMARTIMP", "FORCERAT"], JEDIKNIGHT: ["GRIT", "JUMP", "RESEARCH", "GRIT", "PARRY", "PARRY", "SENSDEMO", "RESEARCH", "REFLECTIMP", "REFLECT", "PARRYIMP", "BAL", "CIRCLESHELTER", "SIDEBYSIDE", "REFLECT", "WILLFORCE", "GUARDREP", "SABERTHROW", "DEDI", "FORCERAT"], JUYO: ["TOUGH", "PARRY", "GRIT", "INTIM", "INNERPEACE", "PARRY", "VAAPADCONT", "LETHALBL", "BAL", "LETHALBL", "QUICKST", "EMBHATE", "INNERPEACE", "INTIM", "JUYOSAV", "QUICKST", "PARRY", "EMBHATE", "DEDI", "MULTOPP"], MAGUS: ["HEALTRANCE", "TOUGH", "CONF", "RESOLVE", "CONF", "HEALTRANCE", "CHANAG", "SECRETLORE", "HEALTRANCEIMP", "SECRETLORE", "RESOLVE", "KNOWPOW", "CHANAG", "MINDMAT", "TOUGH", "CHANAG", "POWDARK", "DEDI", "TRANSMOG", "FORCERAT"], MAKASHI: ["GRIT", "RESDISARM", "GRIT", "PARRY", "PARRY", "MAKTECH", "DUELTRAIN", "FEINT", "PARRY", "FEINT", "PARRY", "PARRY", "INTENSPRE", "PARRYIMP", "GRIT", "DEFTRAIN", "DEDI", "SUMDJEM", "MAKFIN", "MAKFLOUR"], MARAUDER: ["TOUGH", "FRENZ", "FERSTR", "LETHALBL", "FERSTR", "TOUGH", "HERO", "KNOCK", "ENDUR", "LETHALBL", "TOUGH", "FRENZ", "TOUGH", "FERSTR", "NATBRAW", "LETHALBL", "FRENZ", "ENDUR", "DEFSTA", "DEDI"], MARSHAL: ["HARDHD", "GRIT", "STRSMART", "TOUGH", "DURA", "GOODCOP", "BADCOP", "QUICKDR", "HARDHD", "GRIT", "GOODCOP", "POINTBL", "DURA", "UNRELSKEP", "BADCOP", "POINTBL", "HARDHDIMP", "UNRELSKEPIMP", "DEDI", "NATMAR"], MARTIALARTIST: ["IRONBODY", "PARRY", "GRIT", "PRECSTR", "PARRY", "TOUGH", "MARTIALGRACE", "GRIT", "UNARMPARRY", "GRAPPLE", "IRONBODY", "PRECSTRIMP", "OVERBAL", "TOUGH", "MINDMAT", "GRIT", "COORDODGE", "DEDI", "NATBRAW", "PRECSTRSUP"], MASTER: ["CONF", "NOBFOOL", "RESEARCH", "CENTBEING", "CONFIMP", "NOBFOOLIMP", "RESEARCHIMP", "CENTBEING", "FLOWALL", "FORCEALLY", "SUMDJEM", "CENTBEINGIMP", "BOUNDTO", "POWALLY", "DEDI", "FOREWARN", "MASTORDER", "NOTRY", "FORCERAT", "CENTBEINGSUP"], MECHANIC: ["GEARHD", "TOUGH", "FINETUN", "SOLREP", "REDUNSYS", "SOLREP", "GEARHD", "GRIT", "SOLREP", "ENDUR", "BADM", "TOUGH", "CONT", "SOLREP", "FINETUN", "HARDHD", "NATTIN", "HOLDTOG", "DEDI", "HARDHDIMP"], MEDIC: ["FORAG", "STIMSPEC", "GRIT", "SURG", "TOUGH", "SURG", "STIMSPEC", "BACT", "WELLROUND", "GRIT", "STIMAP", "MASDOC", "DODGE", "NATDOC", "STIMAPIMP", "STIMSPEC", "ANAT", "DEDI", "ITSNOTTHATBAD", "STIMAPSUP"], MERCENARY: ["COM", "SECWIND", "POINTBL", "SIDESTEP", "SECWIND", "CONF", "STRONG", "POINTBL", "FLDCOMM", "COM", "NATMAR", "SNIPSHOT", "FLDCOMMIMP", "GRIT", "TOUGH", "LETHALBL", "DEADACC", "TRUEAIM", "DEDI", "TRUEAIM"], MODDER: ["TINK", "RESOLVE", "KNOWSOM", "SIGVEH", "GEARHD", "TINK", "FANCPAINT", "LARGEPROJ", "RESOURCEREFIT", "RESOLVE", "LARGEPROJ", "TOUGH", "JURY", "HIDD", "TINK", "GEARHD", "JURY", "DEDI", "NATTIN", "CUSTLOAD"], NAVIGATOR: ["STUDPLOT", "EXTRACK", "SHORTCUT", "GRIT", "GALMAP", "SHORTCUTIMP", "PLANMAP", "PREEMAVOID", "SHORTCUT", "SWIFT", "UNCANSENS", "TOUGH", "GALMAP", "HOLNAV", "FORCERAT", "PLANMAP", "ONEUNI", "INTUITNAV", "MASSTAR", "DEDI"], NIGHTSISTER: ["WITCHCRAFT", "SUMMONITEM", "GRIT", "EXTRACK", "SENSEADV", "ICHORBLADE", "INTIM", "TOUGH", "BAL", "ICHORBLADEIMP", "GRIT", "SIXSENSE", "COVEN", "ICHORTRANS", "SURVINST", "INTIM", "FORCERAT", "ICHORRES", "FORCEWILL", "DEDI"], NIMAN: ["PARRY", "NOBFOOL", "REFLECT", "GRIT", "DEFTRAIN", "NIMTECH", "TOUGH", "PARRY", "PARRY", "SENSDEMO", "REFLECT", "DEFTRAIN", "SUMDJEM", "REFLECT", "DRAWCLOSER", "CENTBEING", "DEDI", "FORCEASSAULT", "FORCERAT", "CENTBEINGIMP"], OPERATOR: ["GRIT", "GALMAP", "SHORTCUT", "OVERDEF", "FULLTH", "PLANMAP", "GRIT", "DEPSHOT", "SKILLJOCK", "ALLTERDRIV", "OFFDRIVE", "GRIT", "LETSRIDE", "SHORTCUT", "GRIT", "OVERDEF", "DEDI", "SHORTCUTIMP", "SKILLJOCK", "HINDERSHOT"], OUTLAW: ["TINK", "UTINNI", "SPKBIN", "TINK", "SOLREP", "GRIT", "UTINNI", "TOUGH", "UTIL", "SIDESTEP", "BRA", "DEFSTA", "JURY", "SPKBIN", "INVENT", "JURY", "INVENT", "DEDI", "KNOWSCH", "BRA"], PADAWAN: ["PARRY", "TOUGH", "QUICKDR", "GRIT", "TOUGH", "REFLECT", "WELLROUND", "SENSDANG", "PARRY", "LEARNOPP", "VALFACT", "FORCERAT", "REFLECT", "GRIT", "SOMEPROVE", "ADAPT", "BEGLUCK", "TEMPLETR", "SINFLAT", "DEDI"], PADAWANSURVIVOR: ["PARRY", "CONSTVIGIL", "STRSMART", "NOBFOOL", "TOUGH", "REFLECT", "SLEIGHTMIND", "SECRETJEDI", "PARRY", "BAL", "SMOOTHTALK", "MASSHAD", "DISSTRIKE", "UNCANREAC", "SMOOTHTALK", "TRUSTNO", "IMPSECRETJEDI", "TEMPTRAIN", "FORCERAT", "DEDI"], PATH: ["GRIT", "KEENEYED", "FORAG", "SWIFT", "KEENEYED", "OUTDOOR", "TOUGH", "OUTDOOR", "ANIMALEMP", "ANIMALBOND", "GRIT", "SLEIGHTMIND", "MENTBOND", "FORCERAT", "QUICKMOVE", "TOUGH", "SHAREPAIN", "ENDUR", "NATOUT", "DEDI"], PEACE: ["COM", "CONF", "SECWIND", "COMMPRES", "COMMPRES", "TOUGH", "SECWIND", "CONF", "TOUGH", "ENHLEAD", "COM", "FLDCOMM", "STNERV", "SECWIND", "TOUGH", "FLDCOMMIMP", "UNITYASSAULT", "DEDI", "FORCERAT", "NATLEAD"], PERFORMER: ["SMOOTHTALK", "KILL", "DISBEH", "CONV", "DISBEH", "CONGENIAL", "DODGE", "JUMP", "DISBEH", "INTENSPRE", "NATATHL", "SECWIND", "SMOOTHTALK", "DISBEHIMP", "GRIT", "TOUGH", "BIGGESTFAN", "DECEPTAUNT", "COORDODGE", "DEDI"], PILOT: ["FULLTH", "SKILLJOCK", "GALMAP", "LETSRIDE", "SKILLJOCK", "DEAD", "GALMAP", "RAPREC", "FULLTHIMP", "DEADIMP", "GRIT", "NATPIL", "GRIT", "FULLTHSUP", "TRICK", "DEFDRI", "MASPIL", "DEDI", "TOUGH", "BRI"], PIRATE: ["BLA", "TOUGH", "QUICKDR", "KNOWROPES", "GREASE", "TOUGH", "FEARREP", "COMMPRES", "BLA", "DOUBLETALK", "STRSMART", "INTIM", "FEARREP", "INTENSPRE", "COMMPRES", "STNERV", "PREPBOARD", "ALTDEAL", "NATROG", "DEDI"], POLITICO: ["KILL", "GRIT", "PLAUSDEN", "TOUGH", "INSPRHET", "KILL", "SCATH", "PLAUSDEN", "DODGE", "INSPRHETIMP", "SCATHIMP", "WELLROUND", "GRIT", "INSPRHETSUP", "SCATHSUP", "NOBFOOL", "STNERV", "DEDI", "NATCHARM", "INTENSPRE"], PROPAGANDIST: ["GRIT", "POSSPIN", "INKNOW", "CUTQUEST", "INKNOW", "POSSPINIMP", "POSSPIN", "TOUGH", "BADPRESS", "WELLROUND", "GRIT", "CONF", "TOUGH", "CONF", "DODGE", "INFORM", "POSSPIN", "DEDI", "INKNOWIMP", "INKNOW"], PROPHET: ["GRIT", "OVERWAURA", "RAPREC", "CONGENIAL", "SCATH", "PLAUSDEN", "INSPRHET", "RAPREC", "RAPREC", "OVERWAURA", "GRIT", "TWISTWORD", "FEARSOME", "GRIT", "INSPRHETIMP", "CONGENIAL", "OVERWAURAIMP", "FORCERAT", "FONTPOW", "DEDI"], PROTECT: ["TOUGH", "BOD", "GRIT", "TOUGH", "PARRY", "PHYSICIAN", "STIMSPEC", "FORCEPROT", "REFLECT", "STIMSPEC", "HEIGHT", "CENTBEING", "CIRCLESHELTER", "FORCEPROT", "GRIT", "BOD", "CENTBEING", "FORCERAT", "DEDI", "BODIMP"], QUARTERMASTER: ["KNOWSOM", "SMOOTHTALK", "WHEEL", "GRIT", "SMOOTHTALK", "GREASE", "MASMERC", "TOUGH", "GRIT", "WHEEL", "BOUGHT", "GRIT", "KNOWSOM", "SOUNDINV", "SOUNDINV", "INTENSFOC", "DEDI", "NATNEG", "SUPREF", "TOUGH"], RACER: ["GRIT", "SKILLJOCK", "CONDITIONED", "SHORTCUT", "SHORTCUT", "FULLTH", "SHORTCUT", "CONDITIONED", "SKILLJOCK", "FULLTHIMP", "FREERUN", "FREERUNIMP", "GRIT", "FULLTHSUP", "FORCERAT", "BETTERLUCK", "SUPHUMAN", "DEDI", "SHORTCUTIMP", "INTUITEVA"], RECRUIT: ["BASICTRAIN", "SECWIND", "OUTDOOR", "TACTTRAIN", "SECWIND", "VEHTRAIN", "WELLTRAV", "TOUGH", "QUICKDR", "GRIT", "TOUGH", "SPARECL", "SECWIND", "JUMP", "GRIT", "CREATKILL", "DYNFIRE", "DEDI", "TOUGH", "ENDUR"], REPNAVYOFF: ["GRIT", "COM", "COMMPRES", "GALMAP", "COM", "COMMPRES", "GRIT", "KNOWSCH", "ORDSAT", "STNERV", "CONF", "TOUGH", "FIREREADY", "ONORDER", "GALMAP", "HYPASSAULT", "NATLEAD", "DEDI", "CAREPLAN", "OUTMAN"], REPREP: ["GRIT", "LEVER", "KILL", "RESPDEL", "NOBFOOL", "KILL", "RESPDEL", "SMOOTHTALK", "TRANSERR", "LEVER", "SMOOTHTALK", "NOBFOOL", "CONCOPT", "STNERV", "INTENSPRE", "LEVER", "CONCOPTIMP", "NATNEG", "DEDI", "BACKROOM"], RETIREDCLONETROOPER: ["TOUGH", "STEADYAIM", "SPARECL", "GRIT", "COMBATVET", "DURA", "SWIFT", "FAMSUNS", "GRIT", "STIMSPEC", "TOUGH", "DURA", "PERSTARGET", "PWRBLST", "COMBATVET", "PWRBLST", "DEDI", "IMPCOMARMS", "COMARMS", "ENDUR"], RIGGER: ["BLA", "TOUGH", "GEARHD", "LARGEPROJ", "GRIT", "FANCPAINT", "SIGVEH", "LARGEPROJ", "BLA", "OVERAMMO", "TUNEDTHRUST", "BOLSTARMOR", "TOUGH", "CUSTCOOL", "GEARHD", "FORTVAC", "DEDI", "TUNEDTHRUST", "NOTTODAY", "REINFRAME"], SABOTEUR: ["RESOLVE", "SECWIND", "GRIT", "RAPREC", "GRIT", "PWRBLST", "TOUGH", "SECWIND", "TIME2GO", "RAPREC", "RESOLVE", "HARDHD", "TIME2GOIMP", "PWRBLST", "SELDETON", "TOUGH", "DEDI", "MASGREN", "SELDETON", "HARDHDIMP"], SAGE: ["GRIT", "KILL", "RESEARCH", "GRIT", "SMOOTHTALK", "RESEARCH", "CONF", "KNOWSPEC", "VALFACT", "SMOOTHTALK", "KNOWSPEC", "ONEUNI", "FORCERAT", "GRIT", "PREEMAVOID", "KNOWSPEC", "BAL", "FORCEALLY", "NATNEG", "FORCERAT"], SAPPER: ["CONSTSPEC", "TOUGH", "DURA", "GRIT", "KNOWSCH", "CONT", "CONSTSPEC", "PWRBLST", "GRIT", "DURA", "IMPDEF", "PWRBLST", "UTIL", "STRONG", "IMPDET", "MASGREN", "WEAKFOUND", "DEDI", "IMPPOS", "MASTDEMO"], SCAVENGER: ["GRIT", "FORAG", "UTINNI", "STRSMART", "GRIT", "RAPREA", "TINK", "UTINNI", "RAPREA", "JURY", "EXCEEDSPEC", "ONETRASH", "SIXSENSE", "EXCEEDSPECSUP", "EXCEEDSPECIMP", "ANTREAS", "UTILIMP", "UTIL", "DEDI", "CONT"], SCHOLAR: ["RESPSCHOL", "SPKBIN", "GRIT", "BRA", "RESEARCH", "RESPSCHOL", "RESOLVE", "RESEARCH", "COD", "KNOWSPEC", "NATSCH", "WELLROUND", "KNOWSPEC", "INTENSFOC", "CONF", "RESOLVE", "STRGEN", "MENTFOR", "DEDI", "TOUGH"], SCIENTIST: ["KNOWSPEC", "RESPSCHOL", "RESEARCH", "SPKBIN", "RESEARCH", "KNOWSPEC", "HIDD", "TINK", "RESPSCHOL", "MENTFOR", "SPKBIN", "INVENT", "NATSCH", "STRGEN", "INVENT", "TINK", "INTENSFOC", "CAREPLAN", "DEDI", "UTIL"], SCOUND: ["BLA", "CONV", "QUICKDR", "RAPREA", "CONV", "BLA", "CONV", "QUICKST", "HIDD", "TOUGH", "BLA", "SIDESTEP", "TOUGH", "RAPREA", "HIDD", "SIDESTEP", "DEDI", "NATCHARM", "SOFTSP", "QUICKST"], SCOUT: ["RAPREC", "STALK", "GRIT", "SHORTCUT", "FORAG", "QUICKST", "LETSRIDE", "DISOR", "RAPREC", "NATHUN", "FAMSUNS", "SHORTCUT", "GRIT", "HEIGHT", "TOUGH", "QUICKST", "UTIL", "DEDI", "STALK", "DISOR"], SEER: ["FORAG", "UNCANREAC", "GRIT", "EXTRACK", "RAPREA", "KEENEYED", "UNCANREAC", "TOUGH", "SENSDANG", "GRIT", "FOREWARN", "PREEMAVOID", "FORCERAT", "SENSEADV", "FORCEALLY", "DODGE", "RAPREA", "TOUGH", "NATMYSTIC", "FORCERAT"], SENATOR: ["RESOLVE", "RESPDEL", "PLAUSDEN", "GRIT", "RESOLVE", "SAVVY", "CONGENIAL", "NOBFOOL", "GRIT", "INSPRHET", "PLAUSDEN", "SAVVY", "RESISTQUEST", "INSPRHETIMP", "CONGENIAL", "NOBFOOLIMP", "DEDI", "BLATHER", "DIPIMMUN", "RESALLOC"], SENTRY: ["TOUGH", "REFLECT", "GRIT", "CONDITIONED", "UNCANREAC", "GRIT", "REFLECT", "UNCANREAC", "SLEIGHTMIND", "SABERTHROWIMP", "SABERTHROW", "IMPOSFALL", "DODGE", "FEARSHAD", "CONSTVIGIL", "SLEIGHTMIND", "FORCERAT", "REFLECTIMP", "DODGE", "DEDI"], SEPARATISTCOMMANDER: ["GRIT", "WELLTRAV", "COM", "INTIM", "TOUGH", "SPKBIN", "CRUELCOM", "SCATH", "FLDCOMMIMP", "FLDCOMM", "SPKBIN", "SCATHIMP", "DROIDCOMM", "SPKBINSUP", "SPKBINIMP", "SCATHSUP", "LEADFRONT", "DEDI", "INTIM", "LEADBACK"], SHADOW: ["SLEIGHTMIND", "STRSMART", "COD", "INDIS", "WELLROUND", "MENTFOR", "GRIT", "INDIS", "SHROUD", "DODGE", "SLEIGHTMIND", "GRIT", "SLIPMIND", "COD", "NOWYOUSEE", "DODGE", "FORCERAT", "ANAT", "MASSHAD", "DEDI"], SHARPSHOOTER: ["EXTRACK", "SNIPSHOT", "BRA", "GRIT", "GRIT", "TRUEAIM", "DEADACC", "LETHALBL", "BRA", "LETHALBL", "SNIPSHOT", "TRUEAIM", "EXTRACK", "DEADACC", "TOUGH", "CRIPV", "QUICKFIX", "NATMAR", "DEDI", "TARGBL"], SHIEN: ["SIDESTEP", "CONDITIONED", "STRSMART", "REFLECT", "TOUGH", "PARRY", "SHIENTECH", "REFLECT", "PARRY", "COUNTERST", "GRIT", "REFLECTIMP", "DJEMSODEFL", "DEFSTA", "SABERTHROW", "REFLECT", "FALLAVAL", "DEDI", "DISRUPSTRIKE", "REFLECTSUP"], SHIICHO: ["PARRY", "SECWIND", "TOUGH", "PARRY", "SECWIND", "CONDITIONED", "MULTOPP", "DURA", "QUICKDR", "GRIT", "PARRY", "DEFTRAIN", "NATBLADE", "SARSWEEP", "PARRYIMP", "SUMDJEM", "CENTBEING", "DURA", "DEDI", "PARRY"], SHIPCAPTAIN: ["WHEEL", "PRIDEJOY", "GRIT", "KILL", "KILL", "IMPPRIDEJOY", "FLDCOMM", "SKILLJOCK", "WHEEL", "ENCWORD", "SEENTHINGS", "FULLTH", "TRUSTCAP", "INSPRHET", "TRUSTCAP", "SUPPRIDEJOY", "MOSTIMP", "INSPLEAD", "GRIT", "DEDI"], SHIPWRIGHT: ["DOCKEXP", "EYEDET", "GRIT", "CREATDES", "SOLREP", "FINETUN", "EYEDET", "DEPSHOT", "KNOWSCH", "DOCKEXP", "SMARTHAND", "CREATDES", "BOUGHT", "PUSHSPEC", "SOLREP", "CREATDES", "DEDI", "MASTART", "STRGEN", "EXHPORT"], SKIPTRACER: ["BYP", "HARDBOILED", "GOODCOP", "RAPREC", "TOUGH", "EXTRACK", "STRSMART", "BOUGHT", "HARDBOILED", "RAPREC", "STRSMARTIMP", "STRSMART", "BYP", "NOBFOOL", "GOODCOP", "INFORM", "RECSCENE", "HARDBOILED", "DEDI", "SOFTSP"], SLEEPERAGENT: ["COD", "GRIT", "CUNNPERSON", "WELLROUND", "TOUGH", "BYP", "CONV", "CREATKILL", "ANALYZEDATA", "COD", "GRIT", "CONV", "GRIT", "BYP", "DURA", "ASTEPAHEAD", "DEDI", "INSIDEPERSON", "NATCHARM", "INSIDEKNOW"], SLICER: ["COD", "GRIT", "TECHAPT", "BYP", "DEFSLI", "TECHAPT", "GRIT", "BYP", "NATPRO", "BYP", "DEFSLI", "GRIT", "DEFSLI", "DEFSLIIMP", "COD", "RESOLVE", "SKILLSLIC", "MASSLIC", "MENTFOR", "DEDI"], SORESU: ["PARRY", "PARRY", "TOUGH", "DEFSTA", "SORESUTECH", "REFLECT", "GRIT", "GRIT", "CONF", "PARRYIMP", "DEFCIRCLE", "PARRY", "PARRY", "REFLECT", "REFLECT", "DEFSTA", "PARRYSUP", "DEDI", "REFLECTIMP", "STRATFORM"], SQUADLEADER: ["GRIT", "QUICKST", "LETSRIDE", "DEFDRI", "FLDCOMM", "CONF", "QUICKST", "SITAWARE", "COM", "GRIT", "FULLSTOP", "DEFDRI", "FLDCOMMIMP", "COM", "FORMONME", "TRICK", "MASLEAD", "CONF", "DEDI", "BRI"], STARACE: ["GRIT", "SKILLJOCK", "RAPREA", "SOLREP", "INTUITEVA", "CONF", "SOLREP", "GALMAP", "FULLTH", "RAPREA", "EXHPORT", "GRIT", "INTUITSTRIKE", "TOUCH", "GRIT", "SKILLJOCK", "FORCERAT", "TRICK", "DEDI", "INTUITEVA"], STEELHAND: ["GRIT", "IRONBODY", "IRONBODY", "TOUGH", "MARTIALGRACE", "ACKLAYSCST", "UNARMPARRY", "PRECSTR", "DODGE", "SWIFT", "PARRY", "PRECSTRIMP", "DODGEIMP", "TOUGH", "GRIT", "SAPITHSUND", "FORCERAT", "FARSTRIKE", "DEDI", "DODGE"], STRATEGIST: ["RESEARCH", "GRIT", "READANY", "GRIT", "GRIT", "CLEVCOMM", "COM", "WELLREAD", "KNOWSPEC", "RESEARCH", "READANY", "MASSTRAT", "RESEARCHIMP", "KNOWSPEC", "COORDASS", "COM", "THORASS", "CAREPLAN", "READANYIMP", "DEDI"], SURV: ["FORAG", "STALK", "OUTDOOR", "EXTRACK", "OUTDOOR", "SWIFT", "HUNT", "SOFTSP", "TOUGH", "EXTRACK", "STALK", "NATOUT", "TOUGH", "HUNT", "EXTRACK", "BLO", "ENDUR", "DEDI", "GRIT", "HERO"], TACTICIAN: ["OUTDOOR", "COMMPRES", "TOUGH", "SIDESTEP", "OUTDOOR", "CONF", "QUICKDR", "SWIFT", "NATOUT", "TOUGH", "BOD", "BOD", "CONF", "COMMPRES", "FLDCOMM", "SIDESTEP", "COORDASS", "NATLEAD", "FLDCOMMIMP", "DEDI"], TEACHER: ["RESEARCH", "RESPSCHOL", "SENSDANG", "WELLROUND", "WELLTRAV", "GRIT", "NOBFOOL", "ENCWORD", "TOUGH", "SKILLEDTEACH", "MASINST", "NOWMAST", "WISEWARIMP", "WISEWAR", "GRIT", "ONCELEARN", "DEDI", "GRIT", "SKILLEDTEACH", "FORCERAT"], THIEF: ["STRSMART", "BLA", "INDIS", "BYP", "BLA", "DODGE", "GRIT", "HIDD", "STALK", "GRIT", "RAPREA", "SHORTCUT", "BYP", "NATROG", "STRSMART", "JUMP", "MASSHAD", "DODGE", "INDIS", "DEDI"], TRADER: ["KNOWSOM", "CONV", "WHEEL", "SMOOTHTALK", "WHEEL", "GRIT", "SPARECL", "TOUGH", "KNOWSOM", "NOBFOOL", "SMOOTHTALK", "NOBFOOL", "WHEEL", "STNERV", "BLA", "BLA", "KNOWSOM", "NATNEG", "DEDI", "MASMERC"], TRAILBLAZER: ["STALK", "TOUGH", "OUTDOOR", "EXTRACK", "DISOR", "PRIMEPOS", "CUNNSNARE", "OUTDOOR", "GRIT", "DODGE", "BLINDSPOT", "TOUGH", "DODGE", "PREYWEAK", "EXTRACK", "ONENAT", "DEDI", "AMBUSH", "DISOR", "PREYWEAK"], VANGUARD: ["BOD", "CONDITIONED", "TOUGH", "RAPREA", "TOUGH", "MOVTARGET", "POINTBL", "SUPPRFIRE", "CONDITIONED", "BOD", "TOUGH", "RAPREA", "BODIMP", "TOUGH", "SUPPRFIRE", "MOVTARGET", "DEDI", "BODSUP", "DYNFIRE", "SEIZEINIT"], WARDEN: ["GRIT", "TOUGH", "INTIM", "GRIT", "PRECSTR", "CONF", "SCATH", "BADCOP", "SENSEADV", "CONF", "FEARSOME", "NOESC", "TOUGH", "OVERBAL", "BALEGAZE", "BADCOP", "GRAPPLE", "DEDI", "FORCERAT", "FEARSOME"], WARLEADER: ["PRIMEPOS", "SUPPRFIRE", "GRIT", "UNCANSENS", "GRIT", "CAREPLAN", "SENSDANG", "SWIFT", "SUPPRFIRE", "GRIT", "UNCANSENS", "PRESSHOT", "COORDASS", "PRIMEPOS", "BLINDSPOT", "FOREWARN", "CLEVERSOLN", "DEDI", "FORCERAT", "PROPAIM"] }, species: { ALEENA: "Aleena", ANX: "Anx", AQUA: "Aqualish", ARCONA: "Arcona", ARKAN: "Arkanian", BALOSAR: "Balosar", BARDOTTAN: "Bardottan", BESALISK: "Besalisk", BITH: "Bith", BOTH: "Bothan", CAAMASI: "Caamasi", CEREAN: "Cerean", CHADRA: "Chadra-Fan", CHAGRIAN: "Chagrian", CHEVIN: "Chevin", CHISS: "Chiss", CLAWDITE: "Clawdite", CLONE: "Clone", COSIAN: "Cosian", DASHADE: "Dashade", DATHOMIRIAN: "Dathomirian", DEVAR: "Devaronian", DOWUTIN: "Dowutin", DRABATAN: "Drabatan", DRALL: "Drall", DRESSELLIAN: "Dressellian", DROID: "Droid", DUG: "Dug", DUROS: "Duros", ELOM: "Elom", ELOMIN: "Elomin", EWOK: "Ewok", EWOKOFFICIAL: "Ewok", FALLEEN: "Falleen", GAND: "Gand", GANK: "Gank", GEONOSIAN: "Geonosian", GIGORAN: "Gigoran", GOSSAM: "Gossam", GOTAL: "Gotal", GRAN: "Gran", GUNGAN: "Gungan", HARCH: "Harch", HUMAN: "Human", HUMANCOR: "Corellian Human", HUTT: "Hutt", IAKARU: "Iakaru", IKTOTCHI: "Iktotchi", ISHITIB: "Ishi Tib", ITHORIAN: "Ithorian", JAWA: "Jawa", JAWAOFFICIAL: "Jawa", KALLERAN: "Kalleran", KAMINOAN: "Kaminoan", KARKARODON: "Karkarodon", KELDOR: "Kel Dor", KLATOO: "Klatooinian", KUBAZ: "Kubaz", KYUZO: "Kyuzo", LANNIK: "Lannik", LASAT: "Lasat", MANDOHUMAN: "Mandalorian Human", MELITTO: "Melitto", MIKKIAN: "Mikkian", MIRIALAN: "Mirialan", MONCAL: "Mon Calamari", MUSTAFARIAN: "Mustafarian", MUUN: "Muun", NAUTOLAN: "Nautolan", NEIM: "Neimoidian", NIKTO: "Nikto", NOGHRI: "Noghri", PANTORAN: "Pantoran", PAUAN: "Pau'an", PHYDOLON: "Phydolon", POLISMASSAN: "Polis Massan", QUARREN: "Quarren", QUERMIAN: "Quermian", ROD: "Rodian", SAKIYAN: "Sakiyan", SATHARI: "Sathari", SELKATH: "Selkath", SELONIAN: "Selonian", SHIST: "Shistavanen", SKAKOAN: "Skakoan", SULLUSTAN: "Sullustan", TALZ: "Talz", THISSPIASIAN: "Thisspiasian", THOLOTHIAN: "Tholothian", TOGNATHS: "Tognath", TOGRUTA: "Togruta", TOYDARIAN: "Toydarian", TRAND: "Trandoshan", TUSKENRAIDER: "Tusken Raider", TWI: "Twi'lek", UMBARAN: "Umbaran", VERPINE: "Verpine", VURK: "Vurk", WEEQUAY: "Weequay", WHIPHID: "Whiphid", WOOK: "Wookiee", XEXTO: "Xexto", ZABRAK: "Zabrak", ZYGERRIAN: "Zygerrian" }, speciesXp: {}, specs: { ADVISOR: "Advisor", ADVOCATE: "Advocate", AGGRES: "Aggressor", AGITATOR: "Agitator", ALCHEMIST: "Alchemist", AMBASSADOR: "Ambassador", ANALYST: "Analyst", ARBITER: "Arbiter", ARCHEOLOGIST: "Archaeologist", ARMORER: "Armorer", ARTISAN: "Artisan", ASCETIC: "Ascetic", ASSAS: "Assassin", ATARU: "Ataru Striker", BEASTRIDER: "Beast Rider", BGMHUNTER: "Big-Game Hunter", BODYGUARD: "Bodyguard", CHARMER: "Charmer", CLONEARC: "ARC Trooper", CLONECOM: "Clone Commander", CLONEOFF: "Clone Officer", CLONEPIL: "Clone Pilot", CLONETRO: "Clone Trooper", CLONEVET: "Clone Veteran", COLOSSUS: "Colossus", COMMANDO: "Commando", COMMODORE: "Commodore", COURIER: "Courier", CYBERTECH: "Cyber Tech", DEATHWATCHWARRIOR: "Death Watch Warrior", DEMOLITIONIST: "Demolitionist", DOCTOR: "Doctor", DRIVER: "Driver", DROIDSPEC: "Droid Specialist", DROIDTECH: "Droid Tech", ENFORCER: "Enforcer", ENTREPRENEUR: "Entrepreneur", EXECUTIONER: "Executioner", FIGUREHEAD: "Figurehead", FORCEADHERENT: "Force Adherent", FORCEOUTCAST: "Force-Sensitive Outcast", FORCESENSITIVEEMERGENT: "Force-Sensitive Emergent", FORCESENSITIVEEXILE: "Force Sensitive Exile", FRINGER: "Fringer", GADG: "Gadgeteer", GAMBLER: "Gambler", GENERAL: "General", GUNNER: "Gunner", GUNSLINGER: "Gunslinger", HEALER: "Healer", HEAVY: "Heavy", HERMIT: "Hermit", HOTSHOT: "Hotshot", HUNTER: "Hunter", IMPERIALACADEMYCADET: "Imperial Academy Cadet", INFILTRATOR: "Infiltrator", INSTRUCTOR: "Instructor", INTERROGATOR: "Interrogator", INVESTIGATOR: "Investigator", JEDIKNIGHT: "Knight", JUYO: "Juyo Berserker", MAGUS: "Magus", MAKASHI: "Makashi Duelist", MARAUDER: "Marauder", MARSHAL: "Marshal", MARTIALARTIST: "Martial Artist", MASTER: "Master", MECHANIC: "Mechanic", MEDIC: "Medic", MERCENARY: "Mercenary Soldier", MODDER: "Modder", NAVIGATOR: "Navigator", NIGHTSISTER: "Nightsister", NIMAN: "Niman Disciple", OPERATOR: "Operator", OUTLAW: "Outlaw Tech", PADAWAN: "Padawan", PADAWANSURVIVOR: "Padawan Survivor", PATH: "Pathfinder", PEACE: "Peacekeeper", PERFORMER: "Performer", PILOT: "Pilot", PIRATE: "Pirate", POLITICO: "Politico", PROPAGANDIST: "Propagandist", PROPHET: "Prophet", PROTECT: "Protector", QUARTERMASTER: "Quartermaster", RACER: "Racer", RECRUIT: "Recruit", REPNAVYOFF: "Republic Navy Officer", REPREP: "Republic Representative", RETIREDCLONETROOPER: "Retired Clone Trooper", RIGGER: "Rigger", SABOTEUR: "Saboteur", SAGE: "Sage", SAPPER: "Sapper", SCAVENGER: "Scavenger", SCHOLAR: "Scholar", SCIENTIST: "Scientist", SCOUND: "Scoundrel", SCOUT: "Scout", SEER: "Seer", SENATOR: "Senator", SENTRY: "Sentry", SEPARATISTCOMMANDER: "Separatist Commander", SHADOW: "Shadow", SHARPSHOOTER: "Sharpshooter", SHIEN: "Shien Expert", SHIICHO: "Shii-Cho Knight", SHIPCAPTAIN: "Ship Captain", SHIPWRIGHT: "Shipwright", SKIPTRACER: "Skip Tracer", SLEEPERAGENT: "Sleeper Agent", SLICER: "Slicer", SORESU: "Soresu Defender", SQUADLEADER: "Squadron Leader", STARACE: "Starfighter Ace", STEELHAND: "Steel Hand Adept", STRATEGIST: "Strategist", SURV: "Survivalist", TACTICIAN: "Tactician", TEACHER: "Teacher", THIEF: "Thief", TRADER: "Trader", TRAILBLAZER: "Trailblazer", VANGUARD: "Vanguard", WARDEN: "Warden", WARLEADER: "Warleader" }, talents: { AAO: "Against All Odds talent", ACKLAYSCST: "Acklay's Scything Strike talent", ADAPT: "Adaptable talent", ADV: "Adversary talent", AGGRNEG: "Aggressive Negotiations talent", ALCARTS: "Alchemical Arts talent", ALLTERDRIV: "All-Terrain Driver talent", ALTDEAL: "Altered Deal talent", AMBUSH: "Ambush talent", ANALYZEDATA: "Analyze Data talent", ANAT: "Anatomy Lessons talent", ANIMALBOND: "Animal Bond talent", ANIMALBONDIMP: "Animal Bond talent", ANIMALEMP: "Animal Empathy talent", ANTREAS: "Another's Treasure talent", ARM: "Armor Master talent", ARMIMP: "Armor Master talent", ARMSUP: "Armor Master talent", ASFORCEWILLS: "As The Force Wills It talent", ASSAULTDR: "Assault Drop talent", ASTEPAHEAD: "A Step Ahead talent", ATANYCOST: "At Any Cost talent", ATARU: "Ataru Technique talent", BACKROOM: "Backroom Deal talent", BACT: "Bacta Specialist talent", BADCOP: "Bad Cop talent", BADM: "Bad Motivator talent", BADPRESS: "Bad Press talent", BAL: "Balance talent", BALEGAZE: "Baleful Gaze talent", BAR: "Barrage talent", BARREL: "Barrel Roll talent", BARRELIMP: "Barrel Roll talent", BARRELSUP: "Barrel Roll talent", BASICTRAIN: "Basic Combat Training talent", BEASTWRANG: "Beast Wrangler talent", BEGLUCK: "Beginner's Luck talent", BETTERLUCK: "Better Luck Next Time talent", BIGGESTFAN: "Biggest Fan talent", BLA: "Black Market Contacts talent", BLACKMAIL: "Blackmail talent", BLATHER: "Blather talent", BLINDSPOT: "Blind Spot talent", BLO: "Blooded talent", BLOIMP: "Blooded talent", BOD: "Body Guard talent", BODIMP: "Body Guard talent", BODSUP: "Body Guard talent", BOLSTARMOR: "Bolstered Armor talent", BOUGHT: "Bought Info talent", BOUNDTO: "Bound Together talent", BRA: "Brace talent", BRAIMP: "Brace talent", BRASUP: "Brace talent", BRI: "Brilliant Evasion talent", BRNGITDWN: "Bring It Down talent", BURLY: "Burly talent", BYBOOK: "By The Book talent", BYP: "Bypass Security talent", CALLEM: "Call 'Em talent", CALMAURA: "Calming Aura talent", CALMAURAIMP: "Calming Aura talent", CALMCOMM: "Calm Commander talent", CAREPLAN: "Careful Planning talent", CENTBEING: "Center Of Being talent", CENTBEINGIMP: "Center Of Being talent", CENTBEINGSUP: "Center Of Being talent", CHANAG: "Channel Agony talent", CIRCLESHELTER: "Circle Of Shelter talent", CLANKILL: "Clanker Killer talent", CLANKKILLIMP: "Clanker Killer talent", CLEVCOMM: "Clever Commander talent", CLEVERSOLN: "Clever Solution talent", COD: "Codebreaker talent", COM: "Command talent", COMARMS: "Comrades in Arms talent", COMBATPROG: "Combat Programming talent", COMBATVET: "Combat Veteran talent", COMMPRES: "Commanding Presence talent", COMMPRESIMP: "Commanding Presence talent", COMPTECH: "Comprehend Technology talent", CONCOPT: "Consider Our Options talent", CONCOPTIMP: "Consider Our Options talent", CONDITIONED: "Conditioned talent", CONF: "Confidence talent", CONFIMP: "Confidence talent", CONGENIAL: "Congenial talent", CONSTSPEC: "Construction Specialist talent", CONSTVIGIL: "Constant Vigilance talent", CONT: "Contraption talent", CONTPLAN: "Contingency Plan talent", CONV: "Convincing Demeanor talent", COORDASS: "Coordinated Assault talent", COORDODGE: "Coordination Dodge talent", CORSEND: "Corellian Sendoff talent", CORSENDIMP: "Corellian Sendoff talent", COUNTERST: "Counterstrike talent", COVEN: "Coven talent", CREATDES: "Creative Design talent", CREATKILL: "Creative Killer talent", CRIPV: "Crippling Blow talent", CRUCPOINT: "Crucial Point talent", CRUELCOM: "Cruel Commander talent", CUNNPERSON: "Cunning Persona talent", CUNNSNARE: "Cunning Snare talent", CUSTCOOL: "Customized Cooling Unit talent", CUSTLOAD: "Custom Loadout talent", CUTQUEST: "Cutting Question talent", CYBERNETICIST: "Cyberneticist talent", DEAD: "Dead To Rights talent", DEADACC: "Deadly Accuracy talent", DEADIMP: "Dead To Rights talent", DEATHABOVE: "Death From Above talent", DEATHBLOW: "Deathblow talent", DECEPTAUNT: "Deceptive Taunt talent", DEDI: "Dedication talent", DEFCIRCLE: "Defensive Circle talent", DEFDRI: "Defensive Driving talent", DEFSLI: "Defensive Slicing talent", DEFSLIIMP: "Defensive Slicing talent", DEFSTA: "Defensive Stance talent", DEFTMAKER: "Deft Maker talent", DEFTRAIN: "Defensive Training talent", DEPSHOT: "Debilitating Shot talent", DESFLAW: "Design Flaw talent", DESPREP: "Desperate Repairs talent", DIPIMMUN: "Diplomatic Immunity talent", DISARMSMILE: "Disarming Smile talent", DISBEH: "Distracting Behavior talent", DISBEHIMP: "Distracting Behavior talent", DISCLORE: "Disciple Of Lore talent", DISCREDIT: "Discredit talent", DISCSOUL: "Disciplined Soul talent", DISOR: "Disorient talent", DISRUPSTRIKE: "Disruptive Strike talent", DISSTRIKE: "Disorienting Strike talent", DJEMSODEFL: "Djem So Deflection talent", DOCKEXP: "Dockyard Expertise talent", DODGE: "Dodge talent", DODGEIMP: "Dodge talent", DONTSHOOT: "Don't Shoot! talent", DOUBLEORNOTHING: "Double Or Nothing talent", DOUBLEORNOTHINGIMP: "Double Or Nothing talent", DOUBLEORNOTHINGSUP: "Double Or Nothing talent", DOUBLETALK: "Double-Talk talent", DRAWCLOSER: "Draw Closer talent", DROIDCOMM: "Droid Commander talent", DROIDCOMMIMP: "Droid Commander talent", DUELTRAIN: "Duelist's Training talent", DURA: "Durable talent", DYNFIRE: "Dynamic Fire talent", EMBHATE: "Embrace Your Hate talent", EMPTYSOUL: "Empty Soul talent", ENCCOMM: "Encoded Communiqu\xE9 talent", ENCWORD: "Encouraging Words talent", ENDUR: "Enduring talent", ENDURPRES: "Enduring Presence talent", ENERGTRANS: "Energy Transfer talent", ENGREDUN: "Engineered Redundancies talent", ENHLEAD: "Enhanced Leader talent", ESSENKILL: "Essential Kill talent", EXCEEDSPEC: "Exceed Specifications talent", EXCEEDSPECIMP: "Exceed Specifications talent", EXCEEDSPECSUP: "Exceed Specifications talent", EXEMPREP: "Exemplar Of The Republic talent", EXHANDLER: "Expert Handler talent", EXHAUSTQUEST: "Exhaustive Questioning talent", EXHPORT: "Exhaust Port talent", EXTRACK: "Expert Tracker talent", EXTREACH: "Extended Reach talent", EYEDET: "Eye For Detail talent", FALLAVAL: "Falling Avalanche talent", FALLBACK: "Fall Back! talent", FAMSUNS: "Familiar Suns talent", FANCPAINT: "Fancy Paint Job talent", FARSTRIKE: "Far Strike talent", FEARREP: "Fearsome Rep talent", FEARSHAD: "Fear The Shadows talent", FEARSOME: "Fearsome talent", FEINT: "Feint talent", FERSTR: "Feral Strength talent", FINETUN: "Fine Tuning talent", FIRECON: "Fire Control talent", FIREREADY: "Fire When Ready talent", FIRESUP: "Fire Support talent", FIRSTBRO: "First Among Brothers talent", FLDCOMM: "Field Commander talent", FLDCOMMIMP: "Field Commander talent", FLOWALL: "Flows Through All Things talent", FONTPOW: "Font Of Power talent", FORAG: "Forager talent", FORCEALLY: "The Force Is My Ally talent", FORCEASSAULT: "Force Assault talent", FORCECONN: "Force Connection talent", FORCEPROT: "Force Protection talent", FORCERAT: "Force Rating talent", FORCEWILL: "Force Of Will talent", FOREWARN: "Forewarning talent", FORMONME: "Form On Me talent", FORMTACT: "Formation Tactics talent", FORMTACTIMP: "Formation Tactics talent", FORREP: "For The Republic! talent", FORTFAVORBOLD: "Fortune Favors The Bold talent", FORTVAC: "Fortified Vacuum Seal talent", FREERUN: "Freerunning talent", FREERUNIMP: "Freerunning talent", FRENZ: "Frenzied Attack talent", FULLSTOP: "Full Stop talent", FULLTH: "Full Throttle talent", FULLTHIMP: "Full Throttle talent", FULLTHSUP: "Full Throttle talent", GALMAP: "Galaxy Mapper talent", GEARHD: "Gearhead talent", GETDROP: "Get The Drop talent", GOODCOP: "Good Cop talent", GOWITHOUT: "Go Without talent", GRAPPLE: "Grapple talent", GREASE: "Greased Palms talent", GRIT: "Grit talent", GUARDREP: "Guardian Of The Republic talent", GUNSBLAZING: "Guns Blazing talent", HARASS: "Harass talent", HARDBOILED: "Hard-Boiled talent", HARDHD: "Hard Headed talent", HARDHDIMP: "Hard Headed talent", HAWKSWOOP: "Hawk Bat Swoop talent", HEADBUTT: "Headbutt talent", HEALTRANCE: "Healing Trance talent", HEALTRANCEIMP: "Healing Trance talent", HEAVYHITTER: "Heavy Hitter talent", HEIGHT: "Heightened Awareness talent", HERO: "Heroic Fortitude talent", HEROICRES: "Heroic Resilience talent", HIDD: "Hidden Storage talent", HIDDIMP: "Hidden Storage talent", HIGHGTRAIN: "High-G Training talent", HINDERSHOT: "Hindering Shot talent", HITANDRUN: "Hit And Run talent", HOLDTOG: "Hold Together talent", HOLNAV: "Holistic Navigation talent", HUNT: "Hunter talent", HUNTERQUARRY: "Hunter's Quarry talent", HUNTQIMP: "Hunter's Quarry talent", HYPASSAULT: "Hyperspace Assault talent", ICHORBLADE: "Ichor Blade talent", ICHORBLADEIMP: "Ichor Blade talent", ICHORRES: "Ichor Reserve talent", ICHORTRANS: "Ichor Transfusion talent", IDING: "Identify Ingredients talent", IMBUEITEM: "Imbue Item talent", IMPCOMARMS: "Comrades in Arms talent", IMPCONC: "Improvised Concoction talent", IMPDEF: "Improvised Defenses talent", IMPDET: "Improvised Detonation talent", IMPDETIMP: "Improvised Detonation talent", IMPOSFALL: "Impossible Fall talent", IMPPOS: "Improvised Position talent", IMPPRIDEJOY: "Pride And Joy talent", IMPSECRETJEDI: "Secrets Of The Jedi talent", INCITE: "Incite Rebellion talent", INCITEDIST: "Incite Distraction talent", INDIS: "Indistinguishable talent", INDISIMP: "Indistinguishable talent", INDWILL: "Indomitable Will talent", INFORM: "Informant talent", INGRAINLOY: "Ingrained Loyalty talent", INKNOW: "In The Know talent", INKNOWIMP: "In The Know talent", INNERPEACE: "Inner Peace talent", INQPARRYIMP: "Parry talent", INQSCATHIMP: "Scathing Tirade talent", INSIDEKNOW: "Inside Knowledge talent", INSIDEPERSON: "Inside Person talent", INSIGHT: "Insight talent", INSPIRKILL: "Inspiring Kill talent", INSPLEAD: "Inspiring Leadership talent", INSPRHET: "Inspiring Rhetoric talent", INSPRHETIMP: "Inspiring Rhetoric talent", INSPRHETSUP: "Inspiring Rhetoric talent", INTENSFOC: "Intense Focus talent", INTENSPRE: "Intense Presence talent", INTERJECT: "Interjection talent", INTIM: "Intimidating talent", INTUITEVA: "Intuitive Evasion talent", INTUITIMP: "Intuitive Improvements talent", INTUITNAV: "Intuitive Navigation talent", INTUITSHOT: "Intuitive Shot talent", INTUITSTRIKE: "Intuitive Strike talent", INVENT: "Inventor talent", INVIG: "Invigorate talent", IRONBODY: "Iron Body talent", IRONSOUL: "Iron Soul talent", ITSNOTTHATBAD: "It's Not That Bad talent", JETPEXP: "Jetpack Expertise talent", JUMP: "Jump Up talent", JURY: "Jury Rigged talent", JUSTKID: "Just Kidding! talent", JUYOSAV: "Juyo Savagery talent", KEENEYED: "Keen Eyed talent", KILL: "Kill With Kindness talent", KNOCK: "Knockdown talent", KNOWALL: "Know-It-All talent", KNOWENEMY: "Know The Enemy talent", KNOWHEAL: "Knowledgeable Healing talent", KNOWNPROG: "Known Programming talent", KNOWNPROGIMP: "Known Programming talent", KNOWPOW: "Knowledge Is Power talent", KNOWROPES: "Knows The Ropes talent", KNOWSCH: "Known Schematic talent", KNOWSOM: "Know Somebody talent", KNOWSPEC: "Knowledge Specialization talent", KNOWSTR: "Knowledge Is Strength talent", KNOWWEAK: "Know Their Weakness talent", KNOWWEAKIMP: "Know Their Weakness talent", KOITURN: "Koiogran Turn talent", LARGEPROJ: "Larger Project talent", LATTHINK: "Lateral Thinking talent", LEADBACK: "Lead From The Back talent", LEADFRONT: "Lead From The Front talent", LEARNOPP: "Learning Opportunity talent", LETHALBL: "Lethal Blows talent", LETSRIDE: "Let's Ride talent", LEVER: "Leverage talent", LOOM: "Loom talent", LOSETHEM: "Lose Them talent", MACHMEND: "Machine Mender talent", MADEYOUTALK: "Made You Talk talent", MAKFIN: "Makashi Finish talent", MAKFLOUR: "Makashi Flourish talent", MAKTECH: "Makashi Technique talent", MARKDEATH: "Marked For Death talent", MARTIALGRACE: "Martial Grace talent", MASDOC: "Master Doctor talent", MASDRIV: "Master Driver talent", MASGREN: "Master Grenadier talent", MASINST: "Master Instructor talent", MASLEAD: "Master Leader talent", MASMERC: "Master Merchant talent", MASPIL: "Master Pilot talent", MASSHAD: "Master Of Shadows talent", MASSLIC: "Master Slicer talent", MASSTAR: "Master Starhopper talent", MASSTRAT: "Master Strategist talent", MASTART: "Master Artisan talent", MASTDEMO: "Master Demolitionist talent", MASTORDER: "Master Of The Order talent", MEDTRANCE: "Meditative Trance talent", MENACE: "Menace talent", MENTBOND: "Mental Bond talent", MENTFOR: "Mental Fortress talent", MENTTOOLS: "Mental Tools talent", MINDBLEED: "Mind Bleed talent", MINDMAT: "Mind Over Matter talent", MISSCRIT: "Mission Critical talent", MOMENTUM: "Momentum talent", MOREMACH: "More Machine Than Man talent", MOSTIMP: "Most Impressive talent", MOVTARGET: "Moving Target talent", MULTOPP: "Multiple Opponents talent", MUSEUMWORTHY: "Museum Worthy talent", NATATHL: "Natural Athlete talent", NATBLADE: "Natural Blademaster talent", NATBRAW: "Natural Brawler talent", NATCHAMP: "Natural Champion talent", NATCHARM: "Natural Charmer talent", NATCOMM: "Natural Commando talent", NATDOC: "Natural Doctor talent", NATDRIV: "Natural Driver talent", NATENF: "Natural Enforcer talent", NATHUN: "Natural Hunter talent", NATINST: "Natural Instructor talent", NATLEAD: "Natural Leader talent", NATMAR: "Natural Marksman talent", NATMERCH: "Natural Merchant talent", NATMYSTIC: "Natural Mystic talent", NATNEG: "Natural Negotiator talent", NATOP: "Natural Operator talent", NATOUT: "Natural Outdoorsman talent", NATPIL: "Natural Pilot talent", NATPRO: "Natural Programmer talent", NATROG: "Natural Rogue talent", NATSCH: "Natural Scholar talent", NATTIN: "Natural Tinkerer talent", NATTROOP: "Natural Trooper talent", NIMTECH: "Niman Technique talent", NOBFOOL: "Nobody's Fool talent", NOBFOOLIMP: "Nobody's Fool talent", NOESC: "No Escape talent", NOTRY: "There Is No Try talent", NOTTODAY: "Not Today talent", NOWMAST: "Now The Master talent", NOWYOUSEE: "Now You See Me talent", OFFDRIVE: "Offensive Driving talent", ONCELEARN: "Once A Learner talent", ONENAT: "One With Nature talent", ONETRASH: "One Person's Trash talent", ONEUNI: "One With The Universe talent", ONORDER: "On My Order talent", ORDSAT: "Ordnance Saturation talent", OUTDOOR: "Outdoorsman talent", OUTMAN: "Outmaneuver talent", OVERAMMO: "Overstocked Ammo talent", OVERBAL: "Overbalance talent", OVERCHARGE: "Overcharge talent", OVERCHARGEIMP: "Overcharge talent", OVERDEF: "Overwhelm Defenses talent", OVEREM: "Overwhelm Emotions talent", OVERWAURA: "Overwhelming Aura talent", OVERWAURAIMP: "Overwhelming Aura talent", PARRY: "Parry talent", PARRYIMP: "Parry talent", PARRYSUP: "Parry talent", PERSTARGET: "Persistent Targeting talent", PHYSICIAN: "Physician talent", PHYSTRAIN: "Physical Training talent", PILOTTRAIN: "Pilot Training talent", PIN: "Pin talent", PLANMAP: "Planet Mapper talent", PLAUSDEN: "Plausible Deniability talent", PLAUSDENIMP: "Plausible Deniability talent", POINTBL: "Point Blank talent", POSSPIN: "Positive Spin talent", POSSPINIMP: "Positive Spin talent", POWALLY: "Powerful Ally talent", POWDARK: "Power Of Darkness talent", POWPAIN: "Power From Pain talent", PRACSTRAT: "Practiced Strategist talent", PRECAIM: "Precise Aim talent", PRECSTR: "Precision Strike talent", PRECSTRIMP: "Precision Strike talent", PRECSTRSUP: "Precision Strike talent", PREEMAVOID: "Preemptive Avoidance talent", PREEMPTINTER: "Preemptive Intervention talent", PREPBOARD: "Prepare To Be Boarded! talent", PRESPNT: "Pressure Point talent", PRESSHOT: "Prescient Shot talent", PREYWEAK: "Prey On The Weak talent", PRIDEJOY: "Pride And Joy talent", PRIMEPOS: "Prime Positions talent", PROPAIM: "Prophetic Aim talent", PUSHASIDE: "Push Aside talent", PUSHSPEC: "Push The Specs talent", PWRBLST: "Powerful Blast talent", QUICKDR: "Quick Draw talent", QUICKDRIMP: "Quick Draw talent", QUICKFIX: "Quick Fix talent", QUICKMOVE: "Quick Movement talent", QUICKST: "Quick Strike talent", RAINDEATH: "Rain Of Death talent", RAPIDFIRE: "Rapid Fire talent", RAPREA: "Rapid Reaction talent", RAPREC: "Rapid Recovery talent", RAVAGE: "Ravage talent", READANY: "Ready For Anything talent", READANYIMP: "Ready For Anything talent", RECSCENE: "Reconstruct The Scene talent", REDUNSYS: "Redundant Systems talent", REFLECT: "Reflect talent", REFLECTIMP: "Reflect talent", REFLECTSUP: "Reflect talent", REINFRAME: "Reinforced Frame talent", REINITEM: "Reinforce Item talent", RENFORM: "Renegade Form talent", REPPATCHSPEC: "Repair Patch Specialization talent", REROUTEPROC: "Reroute Processors talent", RESALLOC: "Resource Allocation talent", RESDISARM: "Resist Disarm talent", RESEARCH: "Researcher talent", RESEARCHIMP: "Researcher talent", RESISTQUEST: "Resist Questioning talent", RESISTQUESTIMP: "Resist Questioning talent", RESOLVE: "Resolve talent", RESOURCEREFIT: "Resourceful Refit talent", RESPDEL: "Respected Delegate talent", RESPSCHOL: "Respected Scholar talent", SABERSW: "Saber Swarm talent", SABERTHROW: "Saber Throw talent", SABERTHROWIMP: "Saber Throw talent", SAPITHSUND: "Sapith Sundering talent", SARSWEEP: "Sarlacc Sweep talent", SAVVY: "Savvy talent", SAVVYNEG: "Savvy Negotiator talent", SAVVYNEGIMP: "Savvy Negotiator talent", SCATH: "Scathing Tirade talent", SCATHIMP: "Scathing Tirade talent", SCATHSUP: "Scathing Tirade talent", SCRAPEM: "Scrap 'Em! talent", SCRAPEMIMP: "Scrap 'Em! talent", SECCHANCE: "Second Chances talent", SECRETFORCE: "Secrets Of The Force talent", SECRETJEDI: "Secrets Of The Jedi talent", SECRETLORE: "Secret Lore talent", SECWIND: "Second Wind talent", SEENTHINGS: "Seen A Lot Of Things talent", SEIZEINIT: "Seize The Initiative talent", SELDETON: "Selective Detonation talent", SENSDANG: "Sense Danger talent", SENSDEMO: "Sense Emotions talent", SENSEADV: "Sense Advantage talent", SENSESCENE: "Sense The Scene talent", SHAREPAIN: "Share Pain talent", SHIENTECH: "Shien Technique talent", SHORTCUT: "Shortcut talent", SHORTCUTIMP: "Shortcut talent", SHOWBOAT: "Showboat talent", SHROUD: "Shroud talent", SIDEBYSIDE: "Side By Side talent", SIDESTEP: "Side Step talent", SIDESTEPIMP: "Side Step talent", SIGVEH: "Signature Vehicle talent", SINFLAT: "Sincerest Flattery talent", SITAWARE: "Situational Awareness talent", SIXSENSE: "Sixth Sense talent", SKILLEDTEACH: "Skilled Teacher talent", SKILLJOCK: "Skilled Jockey talent", SKILLSLIC: "Skilled Slicer talent", SLEIGHTMIND: "Sleight Of Mind talent", SLIPMIND: "Slippery Minded talent", SMARTHAND: "Smart Handling talent", SMOOTHTALK: "Smooth Talker talent", SNIPSHOT: "Sniper Shot talent", SOFTSP: "Soft Spot talent", SOLREP: "Solid Repairs talent", SOMEPROVE: "Something To Prove talent", SOOTHTONE: "Soothing Tone talent", SORESUTECH: "Soresu Technique talent", SORRYMESS: "Sorry About The Mess talent", SOUNDINV: "Sound Investments talent", SPARECL: "Spare Clip talent", SPITFIRE: "Spitfire talent", SPKBIN: "Speaks Binary talent", SPKBINIMP: "Speaks Binary talent", SPKBINSUP: "Speaks Binary talent", SPUR: "Spur talent", SPURIMP: "Spur talent", SPURSUP: "Spur talent", STALK: "Stalker talent", STANDFIRM: "Stand Firm! talent", STANDFIRMIMP: "Stand Firm! talent", STEADYAIM: "Steady Aim talent", STEADYNERVES: "Steady Nerves talent", STIMAP: "Stim Application talent", STIMAPIMP: "Stim Application talent", STIMAPSUP: "Stim Application talent", STIMSPEC: "Stimpack Specialization talent", STNERV: "Steely Nerves talent", STRATFORM: "Strategic Form talent", STRGEN: "Stroke Of Genius talent", STRONG: "Strong Arm talent", STRSMART: "Street Smarts talent", STRSMARTIMP: "Street Smarts talent", STUDPLOT: "Studious Plotting talent", STUNBL: "Stunning Blow talent", STUNBLIMP: "Stunning Blow talent", SUMDJEM: "Sum Djem talent", SUMMONITEM: "Summon Item talent", SUNDERIMP: "Sunder (Improved) talent", SUPHUMAN: "Superhuman Reflexes talent", SUPPEVI: "Supporting Evidence talent", SUPPRFIRE: "Suppressing Fire talent", SUPPRIDEJOY: "Pride And Joy talent", SUPREF: "Superior Reflexes talent", SURG: "Surgeon talent", SURVFIT: "Survival Of The Fittest talent", SURVINST: "Survivor's Instincts talent", SWIFT: "Swift talent", TACTADV: "Tactical Advance talent", TACTADVIMP: "Tactical Advance talent", TACTEVA: "Tactical Evasion talent", TACTPLAN: "Tactical Planning talent", TACTTRAIN: "Tactical Combat Training talent", TALKTALK: "Talk The Talk talent", TARGBL: "Targeted Blow talent", TARGFIRE: "Targeted Firepower talent", TECHAPT: "Technical Aptitude talent", TEMPLETR: "Temple Training talent", TEMPTRAIN: "Temple Training talent", TERRIFY: "Terrify talent", TERRIFYIMP: "Terrify talent", TERRKILL: "Terrifying Kill talent", THATHOWDONE: "That's How It's Done talent", THORASS: "Thorough Assessment talent", THROWCRED: "Throwing Credits talent", TIME2GO: "Time To Go talent", TIME2GOIMP: "Time To Go talent", TINK: "Tinkerer talent", TOTHEDEATH: "To The Death! talent", TOUCH: "Touch Of Fate talent", TOUGH: "Toughened talent", TOUGHIMP: "Toughened talent", TRANSERR: "Translation Error talent", TRANSMOG: "Transmogrify talent", TRICK: "Tricky Target talent", TRUEAIM: "True Aim talent", TRUSTCAP: "Trust The Captain talent", TRUSTNO: "Trust No One talent", TUNEDTHRUST: "Tuned Maneuvering Thrusters talent", TWISTWORD: "Twisted Words talent", UNARMPARRY: "Unarmed Parry talent", UNCANREAC: "Uncanny Reactions talent", UNCANSENS: "Uncanny Senses talent", UNITYASSAULT: "Unity Assault talent", UNRELSKEP: "Unrelenting Skeptic talent", UNRELSKEPIMP: "Unrelenting Skeptic talent", UNSTOP: "Unstoppable talent", UPANTE: "Up The Ante talent", UTIL: "Utility Belt talent", UTILIMP: "Utility Belt talent", UTINNI: "Utinni! talent", VAAPADCONT: "Vaapad Control talent", VALFACT: "Valuable Facts talent", VEHTRAIN: "Vehicle Combat Training talent", WALKWALK: "Walk The Walk talent", WEAKFOUND: "Weak Foundation talent", WELLREAD: "Well Read talent", WELLROUND: "Well Rounded talent", WELLTRAV: "Well Traveled talent", WHEEL: "Wheel And Deal talent", WILLFORCE: "Will Of The Force talent", WISEWAR: "Wise Warrior talent", WISEWARIMP: "Wise Warrior talent", WITCHCRAFT: "Witchcraft talent", WORKLIKECHARM: "Works Like A Charm talent" }, weapons: { "12DEFEND": "12 Defender", "134ABUZZ": "Model 134a 'Buzzsaw' Rotary Cannon", A280CFEPISTOL: "A280-CFE Convertible Heavy Blaster Pistol", A280CFERIFLE: "A280-CFE Convertible Heavy Blaster Pistol", A95STING: "A95 Stingbeam", AB75BO: "AB-75 Bo-Rifle", ACPREPEATER: "ACP Repeater Gun", AJ23RIF: "AJ-23 Concussive Rifle", AKRABDAG: "'aKraB Clip-point Vibrodagger", ANCIENTSWORD: "Ancient Sword", APGREN: "Armor-piercing Grenade", APM1GR: "AP-M1 Armor Piercing Grenade", APMINE: "Anti-personnel Mine", ARGGAROK: "Arg'garok", ARQUBUS: "Arquebus", ASCIANTHROWDAG: "Ascian Throwing Dagger", ASHLASTAFF: "Ashla Staff", ASSAULTSLUGCARB: "Fyr Assault Carbine", AURBOOM: "Aurateran Boomerang", AVMINE: "Anti-vehicle Mine", BACKHANDSHKGLV: "Backhand Shock Gloves", BARADIUMCHRG: "Baradium Charge", BARDLANCE: "Bardottan Electrolance", BEAMDRILLJ7B: "J-7b Beamdrill", BERSERKERRIF: "Berserker Rifle", BESKAD: "Beskad", BKX4SHOCKGREN: "BKX-4 'Shockwave' Grenade", BLADEBREAKER: "Blade-breaker", BLASTATAPULSE: "ATA Pulse-Wave Blaster", BLASTBOONTA: "Boonta Blaster", BLASTCARB: "Blaster Carbine", BLASTCARBDC15A: "DC-15A Blaster Carbine", BLASTCARBDR45: "DR-45 'Dragoon' Cavalry Blaster", BLASTCARBE5: "E5 Blaster Carbine", BLASTCARBGEO: "Geonosian Blaster Carbine", BLASTDC17: "DC-17 Hand Blaster", BLASTHOLD: "Holdout Blaster", BLASTHVYREP: "Heavy Repeating Blaster", BLASTION: "Ionization Blaster", BLASTLANCE: "Weequay Blaster Lance", BLASTLT: "Light Blaster Pistol", BLASTLTREP: "Light Repeating Blaster", BLASTPIS: "Blaster Pistol", BLASTPISCDEF: "CDEF Blaster Pistol", BLASTPISDR45: "DR-45 'Dragoon' Cavalry Blaster", BLASTPISH7: "H-7 'Equalizer' Blaster Pistol", BLASTPISHH50: "HH-50 Heavy Blaster Pistol", BLASTPISHVY: "Heavy Blaster Pistol", BLASTPISHVYGEO: "Geonosian Heavy Blaster Pistol", BLASTPISTDL19C: "DL-19C Blaster Pistol", BLASTRIF: "Blaster Rifle", BLASTRIFDC15: "DC-15 Blaster Rifle", BLASTRIFDDCMR6: "DDC-MR6 Modular Rifle", BLASTRIFGEO: "Geonosian Blaster Rifle", BLASTRIFHVY: "Heavy Blaster Rifle", BLSTKNUK: "Blast Knuckles", BLUEGRENADE: "Blue Shadow Grenade", BOLACARB: "Bola Carbine", BOWCAST: "Bowcaster", BR219: "BR-219 Heavy Blaster Pistol", BRASS: "Brass Knuckles", BROADSABER: "Broadsaber", BROADSABERHILT: "Broadsaber Hilt", BTX42FLAME: "BT X-42 Heavy Flame Projector", C10DRAGONEYE: "C-10 'Dragoneye Reaper' Heavy Blaster Pistol", CERBLADE: "Ceremonial Blade", CHEWBACCABOWCASTER: "Chewbacca's Bowcaster", CMLORD: "Concussion Missile", COMPBOW: "Corellian Compound Bow", COMPBOWEXP: "Corellian Compound Bow", COMPBOWSTUN: "Corellian Compound Bow", CONTENERAXE: "Contained Energy Ax", CORTSHIELD: "Cortosis Shield", CORTSWORD: "Cortosis Sword", CR8: "Corellian Arms CR-8 Takedown Rifle", CRUSHGAUNTS: "Crushgaunts", CRYOBANRIF: "CryoBan Rifle", CRYOWHIP: "Rodian Cryogen Whip", CS12STUNMAST: "CS-12 Stun Master", CS14GHOST: "CS14 'Ghost' Light Blaster Pistol", CSPL12GREN: "CSPL-12 Projectile Launcher", CUTLASSCOR: "Corellian Cutlass", D29REPULSOR: "D-29 Repulsor Rifle", DARKSABER: "The Darksaber", DC12UBEAM: "DC-12U Beam Rifle", DE10BLAST: "DE-10 Blaster Pistol", DEFSPBLAST: "Defender Sporting Blaster Pistol", DETONITECHRG: "Detonite Charge", DFD1: "DF-D1 Duo-Flechette Rifle", DH17: "DH-17 Blaster Carbine", DHXBLASTRIFHVY: "DH-X Heavy Blaster Rifle", DIIRO: "Diiro", DISRPIS: "Disruptor Pistol", DISRRIF: "Disruptor Rifle", DLS12HBR: "DLS-12 Heavy Blaster Carbine", DLT19DHEAVYBLASRIF: "DLT-19D Heavy Blaster Rifle", DOUBVIBROSW: "Double-Bladed Vibrosword", DROIDDIS: "Droid Disruptor", DUELPIS: "Dueling Pistol", DUSKBLADE: "Duskblade", E11DBLASTERCARBINE: "E-11D Blaster Carbine", E11SNIPER: "E-11s Sniper Rifle", E22BLASTERRIFLE: "E-22 Blaster Rifle", E5BLASTER: "E-5 Blaster Rifle", EE3BLASTER: "EE-3 Blaster Carbine", ELECSTAFF: "Electrostaff", ELECTPULSEDIS: "Electromag-Pulse Disruptor", ELECTRONET: "Electronet", ELECTRONETLAUNCHER: "Electronet Launcher", ELG3ABLAST: "ELG-3A Blaster Pistol", ENERGYBUCK: "Energy Buckler", ENSLING: "Energy Slingshot", EXOGLOVE: "Exoglove", EXPKNIFE: "Explorer's Knife", FC1FLECHETTE: "FC1 Flechette Launcher", FC1FLECHETTEVEH: "FC1 Flechette Launcher", FEARSTICK: "Fear Stick", FINDSMANSHOCKPROD: "Findsman Shockprod", FIRECALLFLAMEPROJ: "'Firecaller' Light Flame Projector", FLAME: "Flame Projector", FLASHSTICK: "Flashstick", FLEX5DETCHRG: "Flex-5 Detonite Tape", FORCEP: "Force Pike", FRAGGR: "Fragmentation Grenade", FS19COMPBOWBROAD: "FS19 Compound Bow", FS19COMPBOWEXPL: "FS19 Compound Bow", FS19COMPBOWINCEN: "FS19 Compound Bow", FS19COMPBOWNET: "FS19 Compound Bow", FS19COMPBOWSTUN: "FS19 Compound Bow", FUELAIRBOMB: "Fuel-air Bomb", FUSCUT: "Fusion Cutter", FWG5FLECHETTE: "FWG-5 Flechette Pistol", FWG7F: "FWG-7 Flechette Smart Carbine", GAFF: "Gaffi Stick", GALAAR15: "GALAAR-15 Blaster Carbine", GARROTE: "Garrote", GLAIVESEL: "Selonian Glaive", GLXFIRE: "GLX Firelance Blaster Rifle", GRAPHARPLAU: "Grapnel-Harpoon Launcher", GRENADLAUNCHZ50: "Z50 Grenade Launcher", GRLIGHTSABER: "Great Lightsaber", GRLIGHTSABERHILT: "Great Lightsaber Hilt", GUNGATL: "Gungan Atlatl", GUNGPES: "Gungan Personal Energy Shield", GUNGPLAS: "Gungan Plasma Ball", GUNGPOLE: "Gungan Electropole", GUNGPOLET: "Gungan Electropole", HANDGRID: "Hand Grinder", HANSOLODL44: "Han Solo's Customized DL-44 Heavy Blaster Pistol", HBT4HUNTING: "HBt-4 Hunting Blaster", HEARTWOODBL: "Heartwood Blaster", HEAVYREPEATER: "Imperial Heavy Repeater", HICMERCYGREN: "HIC 'Mercy' Grenade", HIGHEXPMISSILE: "High-Explosive Missile", HOBBLASTREPHVY: "HOB Heavy Repeating Blaster", IDX9IONSTUN: "Tenloss IDX-9 Ion Stunner", IMPREPCAN: "'Impact' Repulsor Cannon", INFERGREND: "D-24 'Inferno' Grenade", INQLTSABERDBL: "Double-Bladed Lightsaber", IONGREND: "'Lightning' 22 Ion Grenade", IONPIKE: "Ion Pike", IONTHRUST: "Ion Thruster Gun", IR5BLASTPIST: "IR-5 'Intimidator' Blaster Pistol", J10DUALBLASTCAN: "J-10 Dual Blaster Cannon", KALDAGGER: "Kal", KNIFE: "Combat Knife", KNOCKOUTGRENADE: "Knockout Grenade", "KO-2HSP": "KO-2 Heavy Stun Pistol", KWSMKI: "KWS Mk I Saberdart", KYUZOBOW: "Kyuzo Energy Bow", KYUZOPETARS: "Kyuzo Petars", KYUZOSHIELD: "Kyuzo War Shield", KYUZOSHIELDTHROW: "Kyuzo War Shield", L70ACID: "L70 Acid Projector", LBR9STUNRIFLE: "LBR-9 Stun Rifle", LD1TARG: "LD-1 Target Rifle", LIGHTBOW: "Lightbow", LIGHTFOIL: "Lightfoil", LIGHTFOILHILT: "Lightfoil Hilt", LIGHTREPBLASVEH20: "Light Repeating Blaster", LIGHTREPVEHICLE: "Light Repeating Blaster", LJ40CARB: "LJ-40 Concussion Carbine", LJ50CONCRIF: "LJ-50 Concussion Rifle", LONGBOW: "Longbow", LONGWHIP: "Longeing Whip", LTSABER: "Lightsaber", LTSABERBASIC: "Basic Lightsaber", LTSABERBASICHILT: "Basic Lightsaber Hilt", LTSABERCROSSG: "Crossguard Lightsaber", LTSABERCROSSHILT: "Crossguard Lightsaber Hilt", LTSABERDBL: "Double-Bladed Lightsaber", LTSABERDBLHILT: "Double-Bladed Lightsaber Hilt", LTSABERGUASH: "Guard Shoto", LTSABERGUASHHILT: "Guard Shoto Hilt", LTSABERPIKE: "Lightsaber Pike", LTSABERPIKEHILT: "Lightsaber Pike Hilt", LTSABERSHOTO: "Shoto Lightsaber", LTSABERSHOTOHILT: "Shoto Hilt", LTSABERTEMGUAPIKE: "Temple Guard Lightsaber Pike", LTSABERTEMGUAPIKEHILT: "Temple Guard Lightsaber Pike Hilt", LTSABERTRAIN: "Training Lightsaber", LTSABERWHIP: "Lightwhip", LUCKYBL: "Lucky Blaster", LUKELIGHTSABER: "Luke Skywalker's Lightsaber", M1NOVAVIPER: "Model-1 'Nova Viper' Blaster Pistol", M300: "M-300 Hunting Blaster", M3BLASTSHIELD: "M3 Bulwark Blast Shield", M53QUICKTRIGGER: "Model 53 'Quicktrigger' Blaster Pistol", M8KNIFE: "M8 Combat Knife", M9BOOMER: "M9 'Boomer' Heavy Pistol", MICROROCKAA: "Anti-Armor Micro-Rocket", MICROROCKEXP: "Explosive Micro-Rocket", MICROROCKFLE: "Flechette Micro-Rocket", MICROROCKINC: "Incendiary Micro-Rocket", MICROROCKION: "Ion Micro-Rocket", MICROROCKPISTOL: "Micro-Rocket Launcher Pistol", MILHOLDBLAST: "Military Holdout Blaster", MINTORPAP: "Mini-Torpedo, Anti-Personnel", MINTORPARMP: "Mini-Torpedo, Armor Piercing", MINTORPINK: "Mini-Torpedo, Ink", MINTORPION: "Mini-Torpedo, Ion", MINTORPNET: "Mini-Torpedo, Net", MINTORPSTUN: "Mini-Torpedo, Stun", MISS: "Missile Tube", MISSCONCMINI: "Concussion Missile", MK1EMPGR: "Mk II EMP Grenade", MKVIIIMORTAR: "Mk VIII Gravitic Mortar Launcher", MMD18DAG: "MMD-18 Molecular Dagger", MODEL14VIBROSP: "Model 14 'Stalker' Vibrospear", MODEL201MORTAR: "Model 201 Mortar System", MODEL38: "Model 38 Sharpshooter's Rifle", MODEL38DET: "Model 38 Sharpshooter's Rifle", MODEL4THUND: "Model 4 'Thunderhead' Scatter Gun", MODEL57: "Czerka Arms Model 57 'Homesteader' Hunting Rifle", MODEL57DET: "Czerka Arms Model 57 'Homesteader' Hunting Rifle", MODEL80BLASTPIST: "Model 80 Blaster Pistol", MOLTENMAGNET: "Molten Magnet", MONCALBAT: "Mon Calamari Battle Baton", MONCALSPBLAST: "Mon Calamari Spear Blaster", MONCALSPBLASTSP: "Mon Calamari Spear Blaster", MORCORTSTAFF: "Morgukai Cortosis Staff", MR90: "MR-90 Proton Rifle", MSW12: "MSW-12 NanoDagger", MULTIGOO: "Multi-Goo Gun", N4NOISEGREN: "N-4 Noise Grenade", NEEDLEGLOVES: "Needle Gloves", NEURWHIP: "Neuronic Whip", NIGHTBOW: "Energy Bow", NIGHTSTINGER: "Nightstinger Blaster Rifle", NX14: "NX-14 Needler", OBIWANLIGHTSABER: "Obi-Wan Kenobi's Lightsaber", OBSIDIANDAGGER: "Semblan Obsidian Dagger", OK98BLASTCARB: "OK-98 Blaster Carbine", OUROBLADE: "Ouro Blade", PANICPISTOL: "Panic Pistol", PARRDAGG: "Parrying Dagger", PARRVIBRO: "Parrying Vibroblade", PB08HEAVYBLASPISTOL: "PB08 Heavy Blaster Pistol", PHIPHKNIFE: "Philaxian Phase-Knife", PLASMACHRG: "Plasma Charge", POISONGR: "Poison Gas Grenade", POLEAXE: "Trailbreaker Poleaxe", PRECXMARK: "'Precision-X' Marksman Rifle", PROTONGRNAD: "Proton Grenade", PULSECAN: "Pulse Cannon", PULSEDRILLGX: "G9-GX Pulse Drill", PUNCHDAGGER: "Punch Dagger", QIRAMONLITZER: "Qi'ra's Monlitzer S-195 Blaster Pistol", QUILLBOMB: "Quillbomb", RECIPQUADBLASTCAN: "Reciprocating Quad Blaster Cannon", REFCORTCAUNT: "Refined Cortosis Gauntlets", RENHEAVYBLAST: "'Renegade' Heavy Blaster Pistol", REPTHROWRAZ: "Repulsor Throwing Razor", REPULSORGUN: "Repulsor Gun", RGL318: "RGL-318 Rotary Grenade Launcher", RIVETGUN: "Rivet Gun", RLR331: "RLR-331 'Bulldog' Rocket Rifle", RPS6ROCKET: "RPS-6 Rocket Launcher", RS01RIP: "RS01 'Ripper' Powersword", RYYKBLADE: "Ryyk Blade", SABERCANE: "Sabercane", SABERCANEHILT: "Sabercane Hilt", SAPGLOVES: "Sap Gloves", SE14C: "SE-14C Blaster Pistol", SECURITYS5: "'Security' S-5 Heavy Blaster Pistol", SH9: "SH-9 Slugthrower Pistol", SHAPEDCHRG: "Shaped Charge", SHAPEDTHERMALGREN: "Shaped Thermal Grenade", SHIELDGAUNT: "Shield Gauntlet", SHISBLADE: "Shistavanen Combat Utility Vibroblade", SHOCKBOOTS: "Shock Boots", SHOCKGL: "Shock Gloves", SHOCKSTAFF: "Shockprod Staff", SHOCKWHIP: "Shock Whip", SITE145PISTOL: "Site-145 Replica Blaster Pistol", SITHSHIELD: "Sith Shield", SLUGPIS: "Slugthrower Pistol", SLUGPISASP9: "ASP-9 'Vrelt' Autopistol", SLUGRIF: "Slugthrower Rifle", SLUGRIFMKV: "Mark V 'Sand Panther' Hunting Rifle", SLUGRIFSELSHARD: "Shard Shooter", SNAPBATON: "Snap Baton", SONICGREND: "Sonic Grenade", SPOREBSTUNGREN: "Spore - B Stun Grenade", SPORESTGREN: "Spore Stun Grenade", SPRAYFOGREN: "Spray Foam Grenade", SPRAYRIF: "Loronar Spray Rifle", SSB1STATIC: "SSB-1 Static Pistol", SSGMKII: "SSG Mk II 'Paladin' Blaster Rifle", STAFFOFF: "Staff of Office", STEALTH2VX: "Stealth-2VX Palm Shooter", STM40: "ST-M40 Heavy Repeating Blaster Pistol", STOKHLI: "Spray Stick", STUNGR: "Stun Grenade", STVIBKN: "Stealth Vibroknife", STYANAX: "Styanax Lance", SUBDRIOTBLAST: "'Subduer-9' Riot Blaster", SWE2SONIC: "SWE - 2 Sonic Rifle", SWORDCANE: "Sword Cane", SX21SCATTER: "SX-21 Pump-Action Scatter Blaster", "T7DISR ": "T-7 Ion Disruptor", TAGCRYOPROJ: "CryoBan Projector", THERMAXMOD7: "Model 7 Therm-ax", THERMDET: "Thermal Detonator", THNDRBOLT: "Thunderbolt Shock Prod", TRAINSTICK: "Training Stick", TRUNCH: "Truncheon", TUSKPIKE: "Tuskbeast Pike", TZ97SHOCKBATON: "TZ-97 'Zapper' Shock Baton", VACMK127: "Vac Attack Mk-127 Concealable Disc Launcher", VACMK127ARC: "Vac Attack Mk-127 Concealable Disc Launcher", VADERLIGHTSABER: "Darth Vader's Lightsaber", VAMBLADE2S1: "S-1 Vamblade", VAMBLADES1: "S-1 Vamblade", VARHOLDBLAST: "Variable Holdout Blaster", VEHBLASTHVYREP: "Heavy Repeating Blaster", VEHBLASTLTREPEXT: "Light Repeating Blaster", VEHBLASTLTREPLONG: "Light Repeating Blaster", VERPSHATHVYRIF: "Verpine Heavy Shatter Rifle", VERPSHATPIS: "Verpine Shatter Pistol", VERPSHATRIF: "Verpine Shatter Rifle", VES700PULSE: "VES-700 Pulse Rifle", VIBAX: "Vibro-ax", VIBKN: "Vibroknife", VIBROKNUK: "Vibroknucklers", VIBROMACH: "Vibro-machete", VIBRORANG: "Vibrorang", VIBRORANGMELEE: "Vibrorang", VIBRORAPIER: "Vibrorapier", VIBROSAW: "Mk. VIII Vibrosaw", VIBROSPR: "Huntsman Vibrospear", VIBSW: "Vibrosword", VODRANRIFLE: "Vodran Hunting Rifle", VOSSWARSP: "Voss Warspear", VOSSWARSPT: "Voss Warspear", VXBLASTREP: "VX 'Sidewinder' Repeating Blaster", WEIKGS: "Weik Greatsword", WELDINGROD: "Welding Rod", WESTAR35: "WESTAR-35 Blaster Pistol", WIPE3GREN: "Wipe-3 Data-Purge Grenade", WP19INCGREN: "WP-19 Incendiary Grenade", WRISTBLAST: "Wrist Blaster", WW41CRYOGREN: "WW-41 CryoBan Grenade", Z6ROTBLASTCAN: "Z-6 Rotary Blaster Cannon" } };

// src/oggdude.ts
var K = oggdude_keys_default;
var reverse = (m) => {
  const r = {};
  for (const [k, v] of Object.entries(m)) r[v] ??= k;
  return r;
};
var CHAR_KEY = { BR: "brawn", AG: "agility", INT: "intellect", CUN: "cunning", WIL: "willpower", PR: "presence" };
var CHAR_OGG = {
  brawn: ["BR", "Brawn"],
  agility: ["AG", "Agility"],
  intellect: ["INT", "Intellect"],
  cunning: ["CUN", "Cunning"],
  willpower: ["WIL", "Willpower"],
  presence: ["PR", "Presence"]
};
var SKILL_KEYS = {
  ASTRO: "Astrogation (Int)",
  ATHL: "Athletics (Br)",
  BRAWL: "Brawl (Br)",
  CHARM: "Charm (Pr)",
  COERC: "Coercion (Will)",
  COMP: "Computers (Int)",
  COOL: "Cool (Pr)",
  COORD: "Coordination (Ag)",
  CORE: "Core Worlds (Int)",
  DECEP: "Deception (Cun)",
  DISC: "Discipline (Will)",
  EDU: "Education (Int)",
  GUNN: "Gunnery (Ag)",
  LEAD: "Leadership (Pr)",
  LORE: "Lore (Int)",
  LTSABER: "Lightsaber (Br)",
  MECH: "Mechanics (Int)",
  MED: "Medicine (Int)",
  MELEE: "Melee (Br)",
  NEG: "Negotiation (Pr)",
  OUT: "Outer Rim (Int)",
  PERC: "Perception (Cun)",
  PILOTPL: "Piloting - Planetary (Ag)",
  PILOTSP: "Piloting - Space (Ag)",
  RANGHVY: "Ranged - Heavy (Ag)",
  RANGLT: "Ranged - Light (Ag)",
  RESIL: "Resilience (Br)",
  SKUL: "Skulduggery (Cun)",
  STEAL: "Stealth (Ag)",
  SURV: "Survival (Cun)",
  SW: "Streetwise (Cun)",
  UND: "Underworld (Int)",
  VIGIL: "Vigilance (Will)",
  WARF: "Warfare (Int)",
  XEN: "Xenology (Int)"
};
var ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
var decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENT[e] ?? m);
function parseXml(src) {
  const root = { tag: "#root", children: [], text: "" };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<(\/?)([\w:.-]+)([^>]*?)(\/?)>|([^<]+)/g;
  for (const m of src.matchAll(re)) {
    const top = stack[stack.length - 1];
    if (m[1] !== void 0) top.text += m[1];
    else if (m[3]) {
      if (m[2]) {
        if (stack.length > 1) stack.pop();
      } else {
        const n = { tag: m[3], children: [], text: "" };
        top.children.push(n);
        if (!m[5]) stack.push(n);
      }
    } else if (m[6]) top.text += decode(m[6]);
  }
  return root;
}
var kid = (n, tag) => n?.children.find((c) => c.tag === tag);
var kids = (n, tag) => n?.children.filter((c) => c.tag === tag) ?? [];
var txt = (n, tag) => kid(n, tag)?.text.trim() ?? "";
var int3 = (n, tag) => Number(txt(n, tag)) || 0;
var yes = (n, tag) => txt(n, tag).toLowerCase() === "true";
var rankSum = (rank, only) => (rank?.children ?? []).filter((c) => c.tag !== "NonCareerRanks" && (!only || only.includes(c.tag))).reduce((a, c) => a + (Number(c.text) || 0), 0);
function importOggDude(xml, rules) {
  const doc = kid(parseXml(xml), "Character");
  if (!doc) throw new Error("Not an OggDude character file (no <Character> root).");
  const notes = [];
  const ix = rules.ix;
  const desc = kid(doc, "Description");
  const c = newCharacter(txt(desc, "CharName") || txt(doc, "Name") || "Imported character");
  c.player = txt(desc, "PlayerName");
  for (const [k, tag] of [["gender", "Gender"], ["age", "Age"], ["height", "Height"], ["build", "Build"], ["hair", "Hair"], ["eyes", "Eyes"], ["features", "OtherFeatures"]])
    c.description[k] = txt(desc, tag);
  c.description.background = txt(doc, "Story");
  c.credits = int3(doc, "Credits");
  const spKey = txt(kid(doc, "Species"), "SpeciesKey");
  c.species = K.species[spKey] ?? "";
  if (!c.species) notes.push(`Species ${spKey} isn't in the vault.`);
  const subKey = txt(kid(doc, "Species"), "SubSpeciesKey");
  const opts = kids(kid(kid(doc, "Species"), "SelectedOptions"), "CharOption").map((o) => txt(o, "OptionKey")).filter(Boolean);
  if (subKey || opts.length) c.speciesNotes = `OggDude species options: ${[subKey, ...opts].filter(Boolean).join(", ")}`;
  const careerKey = txt(kid(doc, "Career"), "CareerKey");
  c.career = K.careers[careerKey] ?? "";
  if (!c.career) notes.push(`Career ${careerKey} isn't in the vault.`);
  const sp = rules.species(c);
  for (const ch of kids(kid(doc, "Characteristics"), "CharCharacteristic")) {
    const k = CHAR_KEY[txt(ch, "Key")];
    if (!k) continue;
    const rank = kid(ch, "Rank");
    c.charBuys[k] = int3(rank, "PurchasedRanks");
    const other = int3(rank, "CyberRanks") + int3(rank, "ItemRanks") + int3(rank, "AttachRanks") + int3(rank, "GrantRanks");
    if (other) c.charBonus[k] = other;
    const base = int3(rank, "SpeciesRanks") + int3(rank, "StartingRanks");
    if (sp && base && base !== sp.chars[k]) notes.push(`${k}: OggDude species base ${base}, vault says ${sp.chars[k]}.`);
  }
  for (const s of kids(kid(doc, "Skills"), "CharSkill")) {
    const key = txt(s, "Key"), name = SKILL_KEYS[key];
    const rank = kid(s, "Rank");
    const free = int3(rank, "CareerRanks") + int3(rank, "SpeciesRanks") + int3(rank, "StartingRanks") + int3(rank, "TalentRanks") + int3(rank, "GrantRanks");
    const bought = int3(rank, "PurchasedRanks");
    if (!free && !bought) continue;
    if (!name) {
      notes.push(`Skill ${key} has no vault equivalent (ranks ${free + bought}).`);
      continue;
    }
    c.skills[name] = { free, bought };
  }
  c.speciesFreeRanks = sp?.freeRanks.length ?? 0;
  c.freeCareerRanks = kids(kid(kid(doc, "Career"), "CareerSkills"), "Key").length || 4;
  c.freeSpecRanks = kids(kid(kid(doc, "Career"), "CareerSpecSkills"), "Key").length || 2;
  const specs = kids(kid(doc, "Specializations"), "CharSpecialization");
  specs.sort((a, b) => Number(yes(b, "isStartingSpec")) - Number(yes(a, "isStartingSpec")));
  specs.forEach((s, n) => {
    const key = txt(s, "Key"), name = K.specs[key];
    if (!name) {
      notes.push(`Specialisation ${txt(s, "Name") || key} isn't in the vault \u2014 its talents were skipped.`);
      return;
    }
    const talents = [];
    const choices = {};
    for (const t of kids(kid(s, "Talents"), "CharTalent")) {
      if (!yes(t, "Purchased")) continue;
      const i = int3(t, "Row") * 4 + int3(t, "Col");
      talents.push(i);
      const bc = kid(kid(t, "BonusChars"), "BonusChar");
      if (bc) choices[i] = CHAR_KEY[txt(bc, "CharKey")] ?? "";
    }
    c.specs.push({ name, cost: n === 0 ? 0 : specCostFor(c.specs.length + 1, yes(s, "isCareerSpec")), talents, ...Object.keys(choices).length ? { choices } : {} });
  });
  for (const s of kids(kid(doc, "Skills"), "CharSkill")) {
    const name = SKILL_KEYS[txt(s, "Key")];
    if (name && yes(s, "isCareer") && !rules.careerSkills(c).has(name)) c.extraCareerSkills.push(name);
  }
  const powerImport = (kind, group, tag, nodeGroup, nodeTag, keyMap, nodeNames) => {
    for (const p of kids(kid(doc, group), tag)) {
      const bought = kids(kid(p, nodeGroup), nodeTag).filter((a) => yes(a, "Purchased"));
      if (!bought.length) continue;
      const name = keyMap[txt(p, "Key")] ?? (kind === "force" ? ix.forcePower : ix.signature).get(txt(p, "Name"))?.name ?? (txt(p, "Name") || txt(p, "Key"));
      const tree = rules.powerTree(kind, name);
      if (tree) {
        const nodes = bought.map((a) => tree.nodes.find((n) => n.row === int3(a, "Row") && int3(a, "Col") >= n.col && int3(a, "Col") < n.col + n.span)).filter((n) => !!n).map((n) => `${n.row},${n.col}`);
        c.powers.push({ kind, name, nodes: [...new Set(nodes)] });
      } else for (const a of bought) c.purchases.push({ kind, name, detail: nodeNames[txt(a, "Key")] ?? txt(a, "Key"), cost: int3(a, "Cost") });
    }
  };
  powerImport("force", "ForcePowers", "CharForcePower", "ForceAbilities", "CharForceAbility", K.forcePowers, K.forceAbilityNames);
  powerImport("signature", "SigAbilities", "CharSigAbility", "SigAbilityNodes", "CharSigAbilityNode", K.signatures, K.sigNodeNames);
  const xr = kid(kid(doc, "Experience"), "ExperienceRanks");
  const speciesXp = int3(xr, "SpeciesRanks");
  c.xpStart = sp && speciesXp === sp.xp ? null : speciesXp;
  const startBonus = rankSum(xr) - speciesXp - int3(xr, "PurchasedRanks");
  if (startBonus) c.xpBonus.push({ label: "Starting bonus (from OggDude)", amount: startBonus });
  if (int3(xr, "PurchasedRanks")) c.xpLog.push({ date: "", amount: int3(xr, "PurchasedRanks"), note: "Earned XP (imported from OggDude)" });
  const used = int3(kid(doc, "Experience"), "UsedExperience");
  for (const o of kids(kid(doc, "Obligations"), "CharObligation")) c.obligations.push({ type: txt(o, "Name") || txt(o, "ObKey"), value: int3(o, "Size"), notes: txt(o, "Notes") });
  for (const o of kids(kid(doc, "Duties"), "CharDuty")) c.duties.push({ type: txt(o, "Name") || txt(o, "DutKey"), value: int3(o, "Size"), notes: txt(o, "Notes") });
  const mor = kid(doc, "Morality");
  if (mor && (kids(kid(mor, "MoralityPairs"), "MoralityPair").length || txt(kid(mor, "Options"), "Option") !== "None" && txt(mor, "MoralityValue"))) {
    const pair = kid(kid(mor, "MoralityPairs"), "MoralityPair");
    c.morality = { value: int3(mor, "MoralityValue") || 50, strength: txt(pair, "StrengthKey"), weakness: txt(pair, "WeaknessKey") };
  }
  for (const m of kids(kid(doc, "Motivations"), "CharMotivation")) {
    if (!txt(m, "Name") && !txt(m, "Notes") && !txt(m, "MotiveKey")) continue;
    c.motivations.push({ kind: txt(m, "Name") || txt(m, "MotiveKey"), name: txt(m, "SpecMotiveKey"), notes: txt(m, "Notes") });
  }
  const items = [
    ["Weapons", "weapon", "CharWeapon", K.weapons],
    ["Armor", "armour", "CharArmor", K.armour],
    ["Gear", "gear", "CharGear", K.gear]
  ];
  for (const [group, kind, tag, map2] of items) {
    for (const it of kids(kid(doc, group), tag)) {
      const key = txt(it, "ItemKey");
      if (!key) continue;
      const name = map2[key];
      const attachments = kids(kid(it, "PurchasedAttachments"), "CharItemAttachment").map((a) => ({ name: K.attachments[txt(a, "AttachKey")] ?? txt(a, "AttachKey") }));
      const base = { qty: int3(it, "Count") || 1, equipped: yes(it, "Equipped") || yes(it, "Held"), attachments, notes: txt(it, "Notes") };
      if (name) c.inventory.push({ kind, name, ...base });
      else {
        c.inventory.push({ kind, custom: true, name: txt(it, "Rename") || key, ...base, notes: [`OggDude item ${key}`, base.notes].filter(Boolean).join(" \u2014 ") });
        notes.push(`Item ${key} isn't in the vault \u2014 added as a custom item.`);
      }
    }
  }
  c.creationDone = int3(xr, "PurchasedRanks") > 0;
  const spent = rules.xpBreakdown(c).spent;
  if (used && used !== spent) notes.push(`OggDude says ${used} XP spent; the builder counts ${spent}. Check Force powers, signature abilities and specialisation costs.`);
  return { character: c, notes };
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var guid = () => typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "00000000-0000-4000-8000-000000000000";
function exportOggDude(c, rules) {
  const notes = [];
  const ix = rules.ix;
  const out = [];
  const el = (depth, tag, value) => out.push(`${"  ".repeat(depth)}<${tag}>${esc(String(value))}</${tag}>`);
  const open = (depth, tag) => out.push(`${"  ".repeat(depth)}<${tag}>`);
  const close = (depth, tag) => out.push(`${"  ".repeat(depth)}</${tag}>`);
  const rank = (depth, r) => {
    open(depth, "Rank");
    for (const k of ["StartingRanks", "SpeciesRanks", "CareerRanks", "TalentRanks", "PurchasedRanks", "CyberRanks", "NonCareerRanks"]) el(depth + 1, k, r[k] ?? 0);
    close(depth, "Rank");
  };
  const rev = { specs: reverse(K.specs), species: reverse(K.species), careers: reverse(K.careers), forcePowers: reverse(K.forcePowers), signatures: reverse(K.signatures), weapons: reverse(K.weapons), armour: reverse(K.armour), gear: reverse(K.gear), attachments: reverse(K.attachments) };
  const sp = rules.species(c);
  out.push(`<?xml version="1.0" encoding="utf-8"?>`);
  out.push(`<Character xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">`);
  el(1, "Name", c.name);
  el(1, "Key", guid());
  open(1, "Description");
  el(2, "CharName", c.name);
  el(2, "PlayerName", c.player);
  el(2, "Gender", c.description.gender);
  el(2, "Age", c.description.age);
  el(2, "Height", c.description.height);
  el(2, "Build", c.description.build);
  el(2, "Hair", c.description.hair);
  el(2, "Eyes", c.description.eyes);
  el(2, "OtherFeatures", c.description.features);
  close(1, "Description");
  open(1, "Characteristics");
  for (const k of CHARS) {
    const [key, name] = CHAR_OGG[k];
    open(2, "CharCharacteristic");
    el(3, "Key", key);
    el(3, "Name", name);
    rank(3, { SpeciesRanks: rules.baseChar(c, k), PurchasedRanks: c.charBuys[k] ?? 0, TalentRanks: rules.dedication(c, k), CyberRanks: c.charBonus[k] ?? 0 });
    close(2, "CharCharacteristic");
  }
  close(1, "Characteristics");
  open(1, "Motivations");
  c.motivations.forEach((m, i) => {
    open(2, "CharMotivation");
    el(3, "Key", i);
    el(3, "Name", m.kind);
    el(3, "Notes", [m.name, m.notes].filter(Boolean).join(" \u2014 "));
    close(2, "CharMotivation");
  });
  close(1, "Motivations");
  open(1, "Specializations");
  c.specs.forEach((e, n) => {
    const key = rev.specs[e.name];
    if (!key) {
      notes.push(`${e.name} has no OggDude equivalent (homebrew/reSpec) \u2014 left out.`);
      return;
    }
    const tree = K.specTrees[key] ?? [];
    open(2, "CharSpecialization");
    el(3, "Key", key);
    el(3, "Name", e.name);
    el(3, "isStartingSpec", n === 0);
    el(3, "isCareerSpec", !!ix.spec.get(e.name) && rules.isInCareer(c, ix.spec.get(e.name)));
    open(3, "Talents");
    for (let i = 0; i < 20; i++) {
      open(4, "CharTalent");
      el(5, "Key", tree[i] ?? "");
      el(5, "Col", i % 4);
      el(5, "Row", Math.floor(i / 4));
      el(5, "Purchased", e.talents.includes(i));
      const choice = e.choices?.[i];
      if (e.talents.includes(i) && choice && CHAR_OGG[choice]) {
        open(5, "BonusChars");
        open(6, "BonusChar");
        el(7, "CharKey", CHAR_OGG[choice][0]);
        el(7, "Bonus", 1);
        close(6, "BonusChar");
        close(5, "BonusChars");
      }
      close(4, "CharTalent");
    }
    close(3, "Talents");
    close(2, "CharSpecialization");
  });
  close(1, "Specializations");
  const powerExport = (kind, group, tag, nodeGroup, nodeTag, rev2) => {
    open(1, group);
    for (const p of c.powers.filter((x) => x.kind === kind)) {
      const t = rules.powerTree(kind, p.name);
      const key = t?.key || rev2[p.name];
      if (!t || !key) {
        notes.push(`${p.name} has no OggDude key \u2014 left out.`);
        continue;
      }
      open(2, tag);
      el(3, "Key", key);
      el(3, "Name", p.name);
      open(3, nodeGroup);
      for (const n of t.nodes) {
        open(4, nodeTag);
        el(5, "Key", n.key);
        el(5, "Col", n.col);
        el(5, "Row", n.row);
        el(5, "Span", n.span);
        el(5, "Cost", n.cost);
        el(5, "Purchased", p.nodes.includes(`${n.row},${n.col}`));
        close(4, nodeTag);
      }
      close(3, nodeGroup);
      close(2, tag);
    }
    close(1, group);
  };
  powerExport("force", "ForcePowers", "CharForcePower", "ForceAbilities", "CharForceAbility", rev.forcePowers);
  powerExport("signature", "SigAbilities", "CharSigAbility", "SigAbilityNodes", "CharSigAbilityNode", rev.signatures);
  for (const u of c.upgrades ?? []) notes.push(`Upgrade "${u.name}" (${u.cost} XP) and what it grants aren't exported \u2014 add them in OggDude/RPG Sessions.`);
  for (const t of c.extraTalents ?? []) notes.push(`${rules.ix.talent.get(t.name)?.display ?? t.name}${t.ranks > 1 ? ` ${t.ranks}` : ""} (from ${t.source || "outside the trees"}) isn't exported \u2014 add it in OggDude/RPG Sessions.`);
  for (const p of c.purchases.filter((x) => x.kind !== "other")) notes.push(`${p.name}${p.detail ? ` (${p.detail})` : ""} was priced by hand \u2014 add it in OggDude/RPG Sessions.`);
  const careerSkills = rules.careerSkills(c);
  open(1, "Skills");
  for (const [key, name] of Object.entries(SKILL_KEYS)) {
    const e = c.skills[name] ?? {};
    const career = careerSkills.has(name);
    open(2, "CharSkill");
    el(3, "Key", key);
    rank(3, { CareerRanks: e.free ?? 0, PurchasedRanks: e.bought ?? 0, NonCareerRanks: career ? 0 : e.bought ?? 0 });
    el(3, "isCareer", career);
    close(2, "CharSkill");
  }
  close(1, "Skills");
  open(1, "Obligations");
  c.obligations.forEach((o, i) => {
    open(2, "CharObligation");
    el(3, "Key", i);
    el(3, "Name", o.type);
    el(3, "Size", o.value);
    el(3, "Notes", o.notes);
    close(2, "CharObligation");
  });
  close(1, "Obligations");
  open(1, "Duties");
  c.duties.forEach((o, i) => {
    open(2, "CharDuty");
    el(3, "Key", i);
    el(3, "Name", o.type);
    el(3, "Size", o.value);
    el(3, "Notes", o.notes);
    close(2, "CharDuty");
  });
  close(1, "Duties");
  const xp = rules.xpBreakdown(c);
  open(1, "Experience");
  open(2, "ExperienceRanks");
  el(3, "StartingRanks", c.xpBonus.reduce((a, b) => a + b.amount, 0) + (c.xpStart != null ? c.xpStart - (sp?.xp ?? 0) : 0));
  el(3, "SpeciesRanks", sp?.xp ?? c.xpStart ?? 0);
  el(3, "PurchasedRanks", c.xpLog.reduce((a, b) => a + b.amount, 0));
  close(2, "ExperienceRanks");
  el(2, "UsedExperience", xp.spent);
  close(1, "Experience");
  const speciesKey = rev.species[c.species];
  if (!speciesKey && c.species) notes.push(`Species ${c.species} has no OggDude key.`);
  open(1, "Species");
  el(2, "SpeciesKey", speciesKey ?? "");
  close(1, "Species");
  const careerKey = rev.careers[c.career];
  if (!careerKey && c.career) notes.push(`Career ${c.career} has no OggDude key.`);
  open(1, "Career");
  el(2, "CareerKey", careerKey ?? "");
  el(2, "StartingSpecKey", c.specs[0] ? rev.specs[c.specs[0].name] ?? "" : "");
  close(1, "Career");
  for (const [group, tag, kind, map2] of [["Weapons", "CharWeapon", "weapon", rev.weapons], ["Armor", "CharArmor", "armour", rev.armour], ["Gear", "CharGear", "gear", rev.gear]]) {
    open(1, group);
    for (const i of c.inventory.filter((x) => x.kind === kind)) {
      const key = map2[i.name];
      if (!key) {
        notes.push(`${i.name} has no OggDude key \u2014 left out.`);
        continue;
      }
      open(2, tag);
      el(3, "ItemKey", key);
      el(3, "Key", guid());
      el(3, "Equipped", i.equipped);
      el(3, "Count", i.qty);
      if (i.notes) el(3, "Notes", i.notes);
      if (i.custom) {
        notes.push(`Custom item "${i.name}" isn't exported.`);
        continue;
      }
      if (i.tweaks?.length) notes.push(`${i.name}: talent tweaks (${i.tweaks.map((t) => t.effect).join(", ")}) aren't exported \u2014 apply them in OggDude/RPG Sessions.`);
      const att = i.attachments.map((a) => rev.attachments[a.name]).filter(Boolean);
      if (i.attachments.some((a) => Object.values(a.mods ?? {}).some(Boolean))) notes.push(`${i.name}: attachment modifications aren't exported.`);
      if (att.length) {
        open(3, "PurchasedAttachments");
        for (const a of att) {
          open(4, "CharItemAttachment");
          el(5, "AttachKey", a);
          close(4, "CharItemAttachment");
        }
        close(3, "PurchasedAttachments");
      }
      close(2, tag);
    }
    close(1, group);
  }
  el(1, "Story", c.description.background);
  el(1, "Credits", c.credits);
  open(1, "Morality");
  el(2, "MoralityValue", c.morality?.value ?? 50);
  close(1, "Morality");
  el(1, "AutoRecalc", true);
  out.push("</Character>");
  return { xml: out.join("\r\n"), notes };
}

// src/io.ts
function exportJson(c) {
  return JSON.stringify(c, null, 2);
}
function importAny(text, rules) {
  const t = text.trimStart();
  if (t.startsWith("<")) return importOggDude(t, rules);
  const raw = JSON.parse(t);
  if (raw.format !== "swrpg-chargen") throw new Error('Not a Luck of the Droid file (no "format": "swrpg-chargen").');
  return { character: normalise(raw), notes: [] };
}

// src/dataset.ts
var DICE = {
  DI: "difficulty",
  AB: "ability",
  PR: "proficiency",
  CH: "challenge",
  BO: "boost",
  SE: "setback",
  FO: "Force die",
  SU: "success",
  AD: "advantage",
  TR: "triumph",
  FA: "failure",
  TH: "threat",
  DE: "despair",
  LI: "light side",
  DA: "dark side",
  FP: "Force point"
};
function oggMarkdown(s) {
  return s.replace(/\[H\d\](.*?)\[h\d\]/gi, "\n**$1**\n").replace(/\[B\]([\s\S]*?)\[b\]/g, "**$1**").replace(/\[I\]([\s\S]*?)\[i\]/g, "*$1*").replace(/\[P\]/gi, "\n\n").replace(/\[BR\]/gi, "\n").replace(/\[(DI|AB|PR|CH|BO|SE|FO|SU|AD|TR|FA|TH|DE|LI|DA|FP)\]/g, (_m, k) => `*${DICE[k]}*`).replace(/\[[A-Za-z]+\]/g, "").replace(/\n{3,}/g, "\n\n").trim();
}
var kid2 = (n, tag) => n?.children.find((c) => c.tag === tag);
var kids2 = (n, tag) => n?.children.filter((c) => c.tag === tag) ?? [];
var txt2 = (n, tag) => kid2(n, tag)?.text.trim() ?? "";
var yes2 = (n, tag) => txt2(n, tag).toLowerCase() === "true";
var keys = (n) => kids2(n, "Key").map((k) => k.text.trim());
var added = (n) => txt2(n, "Custom") === "AddedItem";
function abilityTree(root, names) {
  const rows = kids2(kid2(root, "AbilityRows"), "AbilityRow");
  const nodes = [];
  const down = [], right = [];
  rows.forEach((row, r) => {
    const ks = keys(kid2(row, "Abilities"));
    const spans = kids2(kid2(row, "AbilitySpan"), "Span").map((s) => Number(s.text) || 0);
    const costs = kids2(kid2(row, "Costs"), "Cost").map((s) => Number(s.text) || 0);
    const dirs = kids2(kid2(row, "Directions"), "Direction");
    down.push([0, 1, 2, 3].map((c) => yes2(dirs[c], "Down")));
    right.push([0, 1, 2].map((c) => yes2(dirs[c], "Right") || yes2(dirs[c + 1], "Left")));
    for (let c = 0; c < 4; c++) {
      const span = spans[c] ?? 1;
      if (!span || !ks[c]) continue;
      const meta = names[ks[c]];
      nodes.push({ key: ks[c], name: meta?.name ?? ks[c], description: meta ? oggMarkdown(meta.description) : "", row: r, col: c, span, cost: costs[c] ?? 0 });
    }
  });
  rows.forEach((row, r) => {
    if (r === 0) return;
    kids2(kid2(row, "Directions"), "Direction").forEach((d, c) => {
      if (yes2(d, "Up") && down[r - 1]) down[r - 1][c] = true;
    });
  });
  return { name: txt2(root, "Name"), key: txt2(root, "Key"), added: added(root), minForceRating: Number(txt2(root, "MinForceRating")) || 0, nodes, down, right };
}
function parseDataset(name, files) {
  const norm2 = (p) => p.replace(/\\/g, "/").replace(/^.*?DataCustom\//i, "").replace(/^[^/]+\/(?=(Specializations|Careers|Force Powers|SigAbilities|Species)\/)/, "");
  const byPath = files.map((f) => ({ path: norm2(f.path), text: f.text })).filter((f) => f.path.toLowerCase().endsWith(".xml"));
  const root = (f) => parseXml(f.text).children.find((c) => !c.tag.startsWith("?"));
  const one = (file) => byPath.find((f) => f.path.toLowerCase().split("/").pop() === file.toLowerCase());
  const dir = (d) => byPath.filter((f) => f.path.toLowerCase().includes(`${d.toLowerCase()}/`));
  const talents = [];
  const t = one("Talents.xml");
  if (t) for (const n of kids2(root(t), "Talent")) {
    const desc = txt2(n, "Description");
    talents.push({
      key: txt2(n, "Key"),
      name: txt2(n, "Name"),
      description: oggMarkdown(desc),
      ranked: yes2(n, "Ranked"),
      activation: { taPassive: "Passive", taAction: "Active (Action)", taManeuver: "Active (Maneuver)", taIncidental: "Active (Incidental)", taIncidentalOOT: "Active (Incidental, Out of Turn)" }[txt2(n, "ActivationValue")] ?? "",
      force: /^\s*Force talent/i.test(desc) || yes2(n, "ForceTalent"),
      added: added(n)
    });
  }
  const specs = [];
  for (const f of dir("Specializations")) {
    const n = root(f);
    if (!n || n.tag !== "Specialization") continue;
    const rows = kids2(kid2(n, "TalentRows"), "TalentRow");
    if (rows.length !== 5) continue;
    const tk = rows.flatMap((r) => keys(kid2(r, "Talents")));
    if (tk.length !== 20) continue;
    const dirs = rows.map((r) => kids2(kid2(r, "Directions"), "Direction"));
    specs.push({
      key: txt2(n, "Key"),
      name: txt2(n, "Name"),
      universal: yes2(n, "Universal"),
      added: added(n),
      source: txt2(n, "Source") || kid2(kid2(n, "Sources"), "Source")?.text.trim() || "",
      careerSkills: keys(kid2(n, "CareerSkills")).map((k) => SKILL_KEYS[k]).filter(Boolean),
      talents: tk,
      down: [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => yes2(dirs[r][c], "Down") || yes2(dirs[r + 1][c], "Up"))),
      right: [0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => yes2(dirs[r][c], "Right") || yes2(dirs[r][c + 1], "Left")))
    });
  }
  const careers = [];
  for (const f of dir("Careers")) {
    const n = root(f);
    if (!n || n.tag !== "Career") continue;
    careers.push({ key: txt2(n, "Key"), name: txt2(n, "Name"), added: added(n), skills: keys(kid2(n, "CareerSkills")).map((k) => SKILL_KEYS[k]).filter(Boolean), specs: keys(kid2(n, "Specializations")) });
  }
  const metaOf = (file, tag) => {
    const m = {};
    const f = one(file);
    if (f) for (const n of kids2(root(f), tag)) m[txt2(n, "Key")] = { name: txt2(n, "Name"), description: txt2(n, "Description") };
    return m;
  };
  const fa = metaOf("Force Abilities.xml", "ForceAbility");
  const sn = metaOf("SigAbilityNodes.xml", "SigAbilityNode");
  const forcePowers = dir("Force Powers").map((f) => root(f)).filter((n) => n?.tag === "ForcePower").map((n) => abilityTree(n, fa));
  const signatures = dir("SigAbilities").map((f) => root(f)).filter((n) => n?.tag === "SigAbility").map((n) => abilityTree(n, sn));
  return { format: "swrpg-dataset", version: 1, name, importedAt: (/* @__PURE__ */ new Date()).toISOString(), files: byPath.length, talents, specs, careers, forcePowers, signatures };
}
async function unzip(buf) {
  const v = new DataView(buf);
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66e3); i--) if (v.getUint32(i, true) === 101010256) {
    eocd = i;
    break;
  }
  if (eocd < 0) throw new Error("Not a zip file.");
  const count = v.getUint16(eocd + 10, true);
  let p = v.getUint32(eocd + 16, true);
  const out = [];
  const dec = new TextDecoder("utf-8");
  for (let n = 0; n < count; n++) {
    if (v.getUint32(p, true) !== 33639248) break;
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true);
    const nameLen = v.getUint16(p + 28, true), extraLen = v.getUint16(p + 30, true), commentLen = v.getUint16(p + 32, true);
    const local = v.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(buf, p + 46, nameLen));
    p += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith("/") || !name.toLowerCase().endsWith(".xml")) continue;
    const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
    const data = new Uint8Array(buf, start, csize);
    let bytes;
    if (method === 0) bytes = data;
    else if (method === 8) bytes = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
    else continue;
    out.push({ path: name, text: dec.decode(bytes) });
  }
  return out;
}

// src/merge.ts
var norm = (s) => {
  let t = s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+talent$/, "").replace(/\*+$/, "").replace(/&/g, " and ").trim();
  const m = /^(.*)\((improved|supreme)\)\s*$/.exec(t);
  if (m) t = `${m[2]} ${m[1]}`;
  return t.replace(/armour/g, "armor").replace(/[^a-z0-9]/g, "");
};
function splitName(name) {
  let base = name.trim();
  let version = 0;
  const v = /\s+v?(\d+(?:\.\d+)*)$/i.exec(base);
  if (v) {
    version = parseFloat(v[1]);
    base = base.slice(0, v.index).trim();
  }
  const respec = /\((?:reSpecialized|reSpec|Respec)\)/i.test(base);
  base = base.replace(/\s*\((?:reSpecialized|reSpec|Respec)\)/i, "").trim();
  return { base, respec, version };
}
function newest(items) {
  const best = /* @__PURE__ */ new Map();
  for (const it of items) {
    const n = splitName(it.name);
    const k = `${norm(n.base)}|${n.respec}`;
    const cur = best.get(k);
    if (!cur || n.version >= cur.version) best.set(k, { item: it, version: n.version });
  }
  return [...best.values()].map((x) => x.item);
}
function mergePacks(base, packs) {
  const comp = {
    ...base,
    specs: [...base.specs],
    talents: [...base.talents],
    careers: base.careers.map((c) => ({ ...c, specs: [...c.specs] })),
    forcePowers: base.forcePowers.map((p) => ({ ...p })),
    signatures: base.signatures.map((p) => ({ ...p }))
  };
  const report = [];
  const talentByNorm = /* @__PURE__ */ new Map();
  for (const t of comp.talents) {
    talentByNorm.set(norm(t.name), t);
    talentByNorm.set(norm(t.display), t);
  }
  const careerByNorm = new Map(comp.careers.map((c) => [norm(c.name), c]));
  const tByKey = /* @__PURE__ */ new Map();
  for (const pack of packs) {
    let enriched = 0, variants = 0, added2 = 0, powers = 0;
    for (const t of pack.talents) tByKey.set(t.key, t);
    const resolve = (key) => {
      const t = tByKey.get(key);
      const name = (t?.name ?? key).replace(/\s*\*+$/, "");
      const baseOf = (n) => n.replace(/\s*\((improved|supreme)\)\s*$/i, "").replace(/^(improved|supreme)\s+/i, "");
      const hit = talentByNorm.get(norm(name)) ?? talentByNorm.get(norm(baseOf(name)));
      const label = name.replace(/^(.*?)\s*\((Improved|Supreme)\)\s*$/i, "$2 $1");
      if (hit) return { talent: hit.name, label };
      const note = `${name} talent`;
      if (!talentByNorm.has(norm(note))) {
        const nt = { name: note, display: name, activation: t?.activation ?? "", ranked: t?.ranked ?? false, force: t?.force ?? false, description: t?.description ?? "", homebrew: t?.added ?? true, fromDataset: pack.name };
        comp.talents.push(nt);
        talentByNorm.set(norm(note), nt);
      }
      return { talent: note, label };
    };
    const careerOfSpec = /* @__PURE__ */ new Map();
    for (const c of pack.careers) for (const k of c.specs) careerOfSpec.set(k, [...careerOfSpec.get(k) ?? [], c.name]);
    for (const ps of newest(pack.specs)) {
      const { base: baseName, respec, version } = splitName(ps.name);
      const wanted = respec ? `${baseName} (reSpec)` : baseName;
      const tree = ps.talents.map(resolve);
      const existing = comp.specs.find((s) => norm(s.name) === norm(wanted));
      const diffs = existing ? existing.tree.filter((cell2, i) => cell2.talent !== tree[i].talent).length : -1;
      const links2 = { down: ps.down, right: ps.right };
      if (existing && diffs === 0) {
        if (!existing.links) {
          existing.links = links2;
          enriched++;
        }
        continue;
      }
      if (existing && diffs <= 2 && !existing.links) {
        existing.links = links2;
        enriched++;
        const which = existing.tree.map((cell2, i) => cell2.talent !== tree[i].talent ? `row ${Math.floor(i / 4) + 1} \u201C${cell2.label}\u201D vs \u201C${tree[i].label}\u201D` : "").filter(Boolean);
        report.push(`${pack.name}: ${existing.name} connections taken from \u201C${ps.name}\u201D, which differs in ${which.join(", ")}.`);
        continue;
      }
      if (existing && !ps.added && existing.links) continue;
      const careers = (careerOfSpec.get(ps.key) ?? []).map((n) => careerByNorm.get(norm(n))?.name ?? n);
      const name = existing ? `${baseName} (${respec ? "reSpec " : ""}${version ? `v${version}` : pack.name})` : wanted;
      if (comp.specs.some((s) => s.name === name)) continue;
      const spec = {
        name,
        careers,
        universal: ps.universal,
        bonusSkills: ps.careerSkills,
        tree,
        links: links2,
        homebrew: ps.added || respec,
        respec,
        fromDataset: pack.name
      };
      comp.specs.push(spec);
      if (existing) {
        variants++;
        report.push(`${pack.name}: \u201C${ps.name}\u201D differs from the vault's ${existing.name} in ${diffs} boxes \u2014 added as \u201C${name}\u201D.`);
      } else added2++;
      for (const c of careers) {
        const k = careerByNorm.get(norm(c));
        if (k && !k.specs.includes(name)) k.specs.push(name);
      }
    }
    for (const pc of pack.careers) {
      if (careerByNorm.has(norm(pc.name))) continue;
      const c = { name: pc.name, note: pc.name, skills: pc.skills, specs: [], signatures: [], books: [pack.name], fromDataset: pack.name };
      c.specs = comp.specs.filter((s) => s.careers.includes(pc.name)).map((s) => s.name);
      comp.careers.push(c);
      careerByNorm.set(norm(c.name), c);
    }
    const attach = (list, trees, make) => {
      for (const t of newest(trees)) {
        const { base: baseName, respec } = splitName(t.name);
        const wanted = respec ? `${baseName} (reSpec)` : baseName;
        const hit = list.find((x) => norm(x.name) === norm(wanted));
        if (hit) {
          if (!hit.tree) {
            hit.tree = t;
            powers++;
          }
          continue;
        }
        list.push(make(wanted, t, respec));
        powers++;
      }
    };
    attach(comp.forcePowers, pack.forcePowers, (name, t, respec) => ({ name, upgrades: [], homebrew: t.added || respec, respec, tree: t, fromDataset: pack.name }));
    attach(comp.signatures, pack.signatures, (name, t, respec) => ({ name, careers: [], homebrew: t.added || respec, respec, tree: t, fromDataset: pack.name }));
    report.unshift(`${pack.name}: ${enriched} specialisation trees joined up, ${added2} specialisations added, ${variants} variants, ${powers} Force power / signature trees.`);
  }
  const byName = (a) => a.sort((x, y) => x.name.localeCompare(y.name));
  byName(comp.specs);
  byName(comp.talents);
  byName(comp.careers);
  byName(comp.forcePowers);
  byName(comp.signatures);
  return { comp, report };
}

// src/main.ts
var DEFAULTS = {
  folders: { ...DEFAULT_FOLDERS },
  charactersFolder: "Characters",
  npcFolder: "Characters/NPCs",
  adversaryFolder: "Adversaries & Creatures",
  links: true,
  talentText: true,
  homebrew: false,
  respec: false,
  strictTrees: true,
  deductCredits: true,
  datasets: [],
  datasetFolder: "SWRPG datasets",
  exportFolder: "SWRPG exports",
  exportToVault: false
};
var PACK = "compendium.json";
var SWA_NOTE = "Star Wars Adversaries";
var SwrpgPlugin = class extends import_obsidian2.Plugin {
  opts;
  compendium = null;
  /** Merged vault + datasets, before the homebrew/reSpec filter. */
  fullCompendium = null;
  mergeReport = [];
  /** True when the data came from vault notes (so links resolve); false for a bundled data pack. */
  fromVault = false;
  loading = null;
  async onload() {
    this.opts = Object.assign({}, DEFAULTS, await this.loadData());
    this.opts.folders = { ...DEFAULT_FOLDERS, ...this.opts.folders };
    this.registerView(VIEW_TYPE, (leaf) => new CharacterView(leaf, this));
    this.registerHoverLinkSource(VIEW_TYPE, { display: "Luck of the Droid", defaultMod: false });
    this.addSettingTab(new SwrpgSettingTab(this.app, this));
    this.addRibbonIcon("user-round-plus", "Luck of the Droid", (evt) => void this.ribbonMenu(evt));
    this.addCommand({ id: "new-character", name: "New player character", callback: () => this.newCharacterPrompt() });
    this.addCommand({ id: "new-npc", name: "New NPC (adversary)", callback: () => this.newNpcPrompt() });
    this.addCommand({ id: "new-npc-from-template", name: "New NPC from an adversary stat block\u2026", callback: () => void this.npcFromTemplatePrompt() });
    this.addCommand({
      id: "npc-from-character",
      name: "Make an NPC copy of this character",
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        const view = this.app.workspace.getActiveViewOfType(CharacterView);
        const file = view?.file ?? f;
        if (!file || file.extension !== "md") return false;
        if (!checking) void this.npcFromCharacterFile(file);
        return true;
      }
    });
    this.addCommand({
      id: "export-pdf",
      name: "Export character sheet to PDF",
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(CharacterView);
        const file = view?.file ?? this.app.workspace.getActiveFile();
        if (!import_obsidian2.Platform.isDesktopApp || !file || file.extension !== "md") return false;
        if (!checking) void (async () => {
          if (isCharacterNote(await this.app.vault.cachedRead(file))) await this.exportPdf(file);
          else new import_obsidian2.Notice("That note isn't a builder character.");
        })();
        return true;
      }
    });
    this.addCommand({ id: "export-npcs-swa", name: "Export all NPCs (Star Wars Adversaries JSON)", callback: () => void this.exportAllSwa() });
    this.addCommand({
      id: "edit-character",
      name: "Edit current character in builder",
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f || f.extension !== "md") return false;
        if (!checking) void this.openCharacterIfNote(f);
        return true;
      }
    });
    this.addCommand({ id: "import-character", name: "Import character (builder JSON or OggDude XML)", callback: () => this.importPrompt() });
    this.addCommand({
      id: "export-character",
      name: "Export current character as JSON",
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f) return false;
        if (!checking) void this.exportFile(f);
        return true;
      }
    });
    this.addCommand({
      id: "export-oggdude",
      name: "Export current character as OggDude XML (for OggDude / RPG Sessions)",
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f) return false;
        if (!checking) void this.exportOggDude(f);
        return true;
      }
    });
    this.addCommand({ id: "import-dataset-zip", name: "Import OggDude dataset (.zip export)", callback: () => this.importDatasetPrompt(false) });
    if (!import_obsidian2.Platform.isMobile) this.addCommand({ id: "import-dataset-folder", name: "Import OggDude dataset (DataCustom folder)", callback: () => this.importDatasetPrompt(true) });
    this.addCommand({ id: "rebuild-data", name: "Rebuild rules data from vault", callback: async () => {
      this.compendium = null;
      await this.ensureCompendium(true);
    } });
    this.addCommand({ id: "save-data-pack", name: "Save rules data pack (for use without the wiki vault)", callback: () => this.saveDataPack() });
    this.registerMarkdownCodeBlockProcessor("swrpg-edit", (_src, el, ctx) => {
      const bar = el.createDiv({ cls: "swrpg-editbar" });
      bar.createSpan({ text: "Generated by Luck of the Droid \u2014 hand edits to the sheet are overwritten (the builder asks first).", cls: "swrpg-editbar-text" });
      const b = bar.createEl("button", { text: "Edit in builder", cls: "mod-cta" });
      b.onclick = () => {
        const f = this.app.vault.getFileByPath(ctx.sourcePath);
        if (f) void this.openView(f);
      };
    });
    this.registerMarkdownCodeBlockProcessor("swrpg-end", (_src, el) => {
      el.createDiv({ cls: "swrpg-endbar", text: "End of generated sheet \xB7 your own notes below are kept" });
    });
    this.registerMarkdownCodeBlockProcessor("swrpg-data", (src, el) => {
      const d = el.createEl("details", { cls: "swrpg-databar" });
      d.createEl("summary", { text: "Character data (used by the builder)" });
      d.createEl("pre", { text: src.length > 4e3 ? src.slice(0, 4e3) + "\n\u2026" : src });
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (!(file instanceof import_obsidian2.TFile) || file.extension !== "md") return;
      menu.addItem((i) => i.setTitle("Edit in Luck of the Droid").setIcon("swords").onClick(() => this.openCharacterIfNote(file)));
    }));
    const stale = (path) => {
      if ([...Object.values(this.opts.folders), this.opts.datasetFolder].some((f) => path.startsWith(f + "/"))) this.compendium = null;
    };
    this.registerEvent(this.app.vault.on("modify", (f) => stale(f.path)));
    this.registerEvent(this.app.vault.on("create", (f) => stale(f.path)));
    this.registerEvent(this.app.vault.on("delete", (f) => stale(f.path)));
    this.app.workspace.onLayoutReady(() => void this.migrateDatasets());
    this.registerEvent(this.app.metadataCache.on("changed", (file, data) => {
      if (file.extension !== "md" || this.lastWritten.get(file.path) === data || !portraitChanged(data)) return;
      const c = readCharacter(data);
      if (c) void this.saveCharacter(file, c);
    }));
    this.registerMarkdownCodeBlockProcessor("swrpg-adversaries", (src, el) => {
      try {
        const list = JSON.parse(src);
        el.createDiv({ cls: "swrpg-editbar", text: `Star Wars Adversaries library: ${list.length} adversaries, offered by \u201CNew NPC from an adversary stat block\u201D. Delete this note to remove it.` });
      } catch {
        el.createDiv({ text: "Star Wars Adversaries library (unreadable)" });
      }
    });
    this.registerMarkdownCodeBlockProcessor("swrpg-dataset", (src, el) => {
      try {
        const p = JSON.parse(src);
        el.createDiv({ cls: "swrpg-editbar", text: `OggDude dataset \u201C${p.name}\u201D: ${p.specs.length} specialisations, ${p.talents.length} talents, ${p.careers.length} careers, ${p.forcePowers.length} Force powers, ${p.signatures.length} signature abilities. Used by the Luck of the Droid; delete this note to remove the dataset.` });
      } catch {
        el.createDiv({ text: "SWRPG dataset (unreadable)" });
      }
    });
  }
  async saveSettings() {
    await this.saveData(this.opts);
    this.compendium = null;
  }
  async ensureCompendium(force = false) {
    if (this.compendium && !force) return this.compendium;
    if (!this.loading) {
      this.loading = (async () => {
        const folders = Object.values(this.opts.folders).map((f) => f.replace(/\/$/, "") + "/");
        const files = this.app.vault.getMarkdownFiles().filter((f) => folders.some((d) => f.path.startsWith(d)));
        const src = await Promise.all(files.map(async (f) => ({ path: f.path, text: await this.app.vault.cachedRead(f) })));
        let comp = buildCompendium(src, this.opts.folders);
        this.fromVault = comp.specs.length > 0 && comp.skills.length > 0;
        if (!this.fromVault) {
          const p = (0, import_obsidian2.normalizePath)(`${this.manifest.dir}/${PACK}`);
          if (await this.app.vault.adapter.exists(p)) comp = JSON.parse(await this.app.vault.adapter.read(p));
          else new import_obsidian2.Notice("Luck of the Droid: no rules notes found in the configured folders, and no data pack. Check the plugin settings.");
        }
        const packs = await this.loadPacks();
        if (packs.length) {
          const merged = mergePacks(comp, packs);
          comp = merged.comp;
          this.mergeReport = merged.report;
        } else this.mergeReport = [];
        this.fullCompendium = comp;
        comp = filterContent(comp, this.opts.homebrew, this.opts.respec);
        this.compendium = comp;
        if (force) new import_obsidian2.Notice(`Luck of the Droid: loaded ${comp.specs.length} specialisations, ${comp.talents.length} talents, ${comp.weapons.length + comp.armour.length + comp.gear.length} items.`);
      })().finally(() => {
        this.loading = null;
      });
    }
    await this.loading;
    return this.compendium;
  }
  async rules() {
    return new Rules(new Index(await this.ensureCompendium()));
  }
  linksOn() {
    return this.opts.links && this.fromVault;
  }
  conflictAsk = null;
  /** Text the builder last wrote to each note, so a view can tell its own saves from outside changes. */
  lastWritten = /* @__PURE__ */ new Map();
  /**
   * Write the character. If the sheet was edited by hand since the builder last wrote it, ask first:
   * keep a copy ("Jim rev b") then update, overwrite, or don't save. Returns false if nothing was written.
   */
  async saveCharacter(file, c) {
    const current = await this.app.vault.read(file);
    if (sheetEdited(current)) {
      this.conflictAsk ??= new ConflictModal(this.app, file.basename).ask().then(async (choice) => {
        if (choice === "copy") {
          const copy = await this.app.vault.create(this.revisionPath(file), current);
          new import_obsidian2.Notice(`Kept your hand-edited sheet as \u201C${copy.basename}\u201D.`);
        }
        return choice !== "cancel";
      }).finally(() => {
        this.conflictAsk = null;
      });
      if (!await this.conflictAsk) return false;
    }
    const rules = await this.rules();
    const { sheet, npcLines } = this.sheetFor(c, rules);
    let written = "";
    await this.app.vault.process(file, (prev) => written = writeCharacter(c, sheet, prev, npcLines));
    this.lastWritten.set(file.path, written);
    return true;
  }
  /** "Jim.md" -> "Jim rev b.md", then rev c, ... */
  revisionPath(file) {
    const base = file.basename.replace(/ rev [a-z]$/, "");
    const dir = file.parent?.path && file.parent.path !== "/" ? `${file.parent.path}/` : "";
    for (let i = 1; i < 26; i++) {
      const p = (0, import_obsidian2.normalizePath)(`${dir}${base} rev ${String.fromCharCode(97 + i)}.md`);
      if (!this.app.vault.getAbstractFileByPath(p)) return p;
    }
    return (0, import_obsidian2.normalizePath)(`${dir}${base} rev ${Date.now()}.md`);
  }
  sheetFor(c, rules) {
    const opt = { links: this.linksOn(), talentText: this.opts.talentText };
    return isNpc(c) ? { sheet: renderNpcSheet(c, rules, opt), npcLines: npcFrontmatter(c, rules) } : { sheet: renderSheet(c, rules, opt), npcLines: [] };
  }
  async createCharacterFile(c) {
    const folder = (0, import_obsidian2.normalizePath)(isNpc(c) ? this.opts.npcFolder || "Characters/NPCs" : this.opts.charactersFolder);
    if (!this.app.vault.getAbstractFileByPath(folder)) await this.app.vault.createFolder(folder);
    let path = (0, import_obsidian2.normalizePath)(`${folder}/${c.name.replace(/[\\/:*?"<>|#^[\]]/g, "")}.md`);
    for (let n = 2; this.app.vault.getAbstractFileByPath(path); n++) path = (0, import_obsidian2.normalizePath)(`${folder}/${c.name} ${n}.md`);
    const rules = await this.rules();
    const { sheet, npcLines } = this.sheetFor(c, rules);
    return this.app.vault.create(path, writeCharacter(c, sheet, "", npcLines));
  }
  async openView(file) {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE).find((l) => l.view.file?.path === file.path);
    const leaf = existing ?? this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_TYPE, active: true, state: { file: file.path } });
    void this.app.workspace.revealLeaf(leaf);
  }
  async openCharacterIfNote(file) {
    const text = await this.app.vault.read(file);
    if (isCharacterNote(text)) return this.openView(file);
    new import_obsidian2.Notice("That note isn't a builder character. Use \u201CNew character\u201D to make one.");
  }
  async openForActiveOrNew() {
    const f = this.app.workspace.getActiveFile();
    if (f && f.extension === "md" && isCharacterNote(await this.app.vault.cachedRead(f))) return this.openView(f);
    this.newCharacterPrompt();
  }
  async ribbonMenu(evt) {
    const m = new import_obsidian2.Menu();
    const f = this.app.workspace.getActiveFile();
    if (f && f.extension === "md" && isCharacterNote(await this.app.vault.cachedRead(f)))
      m.addItem((i) => i.setTitle(`Edit \u201C${f.basename}\u201D in the builder`).setIcon("swords").onClick(() => void this.openView(f)));
    m.addItem((i) => i.setTitle("New player character").setIcon("user-round-plus").onClick(() => this.newCharacterPrompt()));
    m.addItem((i) => i.setTitle("New NPC (adversary)").setIcon("skull").onClick(() => this.newNpcPrompt()));
    m.addItem((i) => i.setTitle("New NPC from an adversary stat block\u2026").setIcon("copy").onClick(() => void this.npcFromTemplatePrompt()));
    m.addSeparator();
    m.addItem((i) => i.setTitle("Import character or NPCs\u2026").setIcon("import").onClick(() => this.importPrompt()));
    m.showAtMouseEvent(evt);
  }
  newNpcPrompt() {
    new NewNpcModal(this.app, async (name, type) => {
      const file = await this.createCharacterFile(newNpc(name || "New NPC", type));
      await this.openView(file);
    }).open();
  }
  /** Vault adversary notes (by their adversary_type property) plus any imported Star Wars Adversaries library. */
  async templates() {
    const out = [];
    const folder = (0, import_obsidian2.normalizePath)(this.opts.adversaryFolder) + "/";
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!f.path.startsWith(folder)) continue;
      const fm = this.app.metadataCache.getFileCache(f)?.frontmatter;
      if (!fm?.adversary_type) continue;
      out.push({ label: `${f.basename} \u2014 ${String(fm.adversary_type)} \xB7 vault`, note: { name: f.basename, path: f.path, fm, body: "" } });
    }
    for (const a of await this.loadSwaLibrary()) {
      const book = (a.tags ?? []).find((t) => t.startsWith("book:"))?.slice(5);
      const src = (a.tags ?? []).find((t) => t.startsWith("source:"))?.slice(7);
      out.push({ label: `${a.name} \u2014 ${a.type} \xB7 Star Wars Adversaries${book ? ` (${book})` : ""}${src && src !== "Official" ? ` \xB7 ${src}` : ""}`, swa: a });
    }
    return out.sort((a, b) => a.label.localeCompare(b.label));
  }
  async npcFromTemplatePrompt() {
    const list = await this.templates();
    if (!list.length) {
      new import_obsidian2.Notice(`No adversary notes found in \u201C${this.opts.adversaryFolder}\u201D, and no Star Wars Adversaries file imported.`);
      return;
    }
    new TemplatePicker(this.app, list, async (t) => {
      const rules = await this.rules();
      let c, notes = [];
      if (t.note) {
        const f = this.app.vault.getFileByPath(t.note.path);
        const body = f ? (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n/, "") : "";
        c = npcFromAdversary({ ...t.note, body }, rules.ix);
      } else ({ character: c, notes } = npcFromSwa(t.swa, rules.ix));
      const file = await this.createCharacterFile(c);
      await this.openView(file);
      if (notes.length) new import_obsidian2.Notice(`Copied ${c.name}. Not matched:
\u2022 ${notes.join("\n\u2022 ")}`, 1e4);
    }).open();
  }
  async npcFromCharacterFile(file) {
    const pc = readCharacter(await this.app.vault.read(file));
    if (!pc) {
      new import_obsidian2.Notice("That note isn't a builder character.");
      return;
    }
    if (isNpc(pc)) {
      new import_obsidian2.Notice(`${pc.name} is already an NPC.`);
      return;
    }
    const c = npcFromCharacter(pc, await this.rules());
    const out = await this.createCharacterFile(c);
    await this.openView(out);
    new import_obsidian2.Notice(`Made \u201C${out.basename}\u201D, a nemesis with ${pc.name}'s numbers. Change its type on the Profile tab.`);
  }
  async loadSwaLibrary() {
    const f = this.app.vault.getFileByPath(this.datasetPath(SWA_NOTE));
    if (!f) return [];
    const m = /```swrpg-adversaries\n([\s\S]*?)\n```/.exec(await this.app.vault.cachedRead(f));
    try {
      return m ? JSON.parse(m[1]) : [];
    } catch {
      return [];
    }
  }
  /** A Star Wars Adversaries file: a handful become NPC notes; a big one (their whole database) becomes the template library. */
  async importSwa(list) {
    if (list.length > 12) {
      const folder = (0, import_obsidian2.normalizePath)(this.opts.datasetFolder);
      if (!this.app.vault.getFolderByPath(folder)) await this.app.vault.createFolder(folder);
      const text = `---
tags:
  - swrpg/dataset
---
Adversaries imported from a Star Wars Adversaries (swa.stoogoff.com) file, for **New NPC from an adversary stat block**.

\`\`\`swrpg-adversaries
${JSON.stringify(list)}
\`\`\`
`;
      const path = this.datasetPath(SWA_NOTE);
      const existing = this.app.vault.getFileByPath(path);
      if (existing) await this.app.vault.process(existing, () => text);
      else await this.app.vault.create(path, text);
      new import_obsidian2.Notice(`Saved ${list.length} adversaries as NPC templates (${path}). Use \u201CNew NPC from an adversary stat block\u201D to copy one.`, 8e3);
      return;
    }
    const rules = await this.rules();
    let last = null;
    const notes = [];
    for (const a of list) {
      const r = npcFromSwa(a, rules.ix);
      last = await this.createCharacterFile(r.character);
      notes.push(...r.notes.map((x) => `${a.name}: ${x}`));
    }
    if (last) await this.openView(last);
    new import_obsidian2.Notice(`Imported ${list.length} NPC${list.length > 1 ? "s" : ""} into ${this.opts.npcFolder}.${notes.length ? `

Not matched:
\u2022 ${notes.join("\n\u2022 ")}` : ""}`, notes.length ? 12e3 : 5e3);
  }
  /** Open the sheet and hand it to Obsidian's own Export to PDF (desktop only). */
  async exportPdf(file) {
    if (!import_obsidian2.Platform.isDesktopApp) {
      new import_obsidian2.Notice("PDF export needs Obsidian on desktop.");
      return;
    }
    const leaf = this.app.workspace.getLeavesOfType("markdown").find((l) => l.view.file?.path === file.path) ?? this.app.workspace.getLeaf("tab");
    await leaf.openFile(file, { active: true });
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    const commands = this.app.commands;
    if (!commands.executeCommandById("workspace:export-pdf")) new import_obsidian2.Notice("Couldn't start Obsidian's Export to PDF. Open the sheet and use the \u22EF menu \u2192 Export to PDF.");
  }
  /** Memory Cores and Motivators options: from a note of that name (the whole book), else the wiki's Droid Hardware page. */
  async upgradePresets() {
    const ix = (await this.rules()).ix;
    const files = this.app.vault.getMarkdownFiles();
    const f = files.find((x) => x.basename === "Memory Cores and Motivators") ?? files.find((x) => x.basename === "Droid Hardware");
    if (!f) return [];
    return parseUpgradeNote(await this.app.vault.cachedRead(f), ix, f.basename);
  }
  async exportSwa(file) {
    const c = readCharacter(await this.app.vault.read(file));
    if (!c || !isNpc(c)) {
      new import_obsidian2.Notice("That note isn't a builder NPC.");
      return;
    }
    await this.saveExport(`${c.name}.swa.json`, JSON.stringify([npcToSwa(c, await this.rules())], null, 1), "application/json");
  }
  async exportAllSwa() {
    const rules = await this.rules();
    const out = [];
    for (const f of this.app.vault.getMarkdownFiles()) {
      const text = await this.app.vault.cachedRead(f);
      if (!isCharacterNote(text)) continue;
      const c = readCharacter(text);
      if (c && isNpc(c)) out.push(npcToSwa(c, rules));
    }
    if (!out.length) {
      new import_obsidian2.Notice("No builder NPCs in this vault yet.");
      return;
    }
    await this.saveExport("swrpg-npcs.swa.json", JSON.stringify(out, null, 1), "application/json");
    new import_obsidian2.Notice(`Exported ${out.length} NPCs. In Star Wars Adversaries, use Import to load them.`);
  }
  newCharacterPrompt() {
    new TextPrompt(this.app, "New character", "Name", async (name) => {
      const file = await this.createCharacterFile(newCharacter(name || "New Character"));
      await this.openView(file);
    }).open();
  }
  importPrompt() {
    const input = createEl("input", { attr: { type: "file", accept: ".json,.xml" } });
    input.onchange = async () => {
      const f = input.files?.[0];
      if (!f) return;
      try {
        const text = await f.text();
        if (text.trimStart().startsWith("[")) {
          const list = JSON.parse(text);
          if (isSwaList(list)) {
            await this.importSwa(list);
            return;
          }
        }
        const rules = await this.rules();
        const { character, notes } = importAny(text, rules);
        const file = await this.createCharacterFile(character);
        await this.openView(file);
        new import_obsidian2.Notice(`Imported ${character.name}.${notes.length ? `
${notes.length} things need checking \u2014 see the builder's warnings.` : ""}`);
        if (notes.length) console.warn("SWRPG import notes", notes);
      } catch (e) {
        new import_obsidian2.Notice(`Import failed: ${e.message}`);
      }
    };
    input.click();
  }
  async exportFile(file) {
    const c = readCharacter(await this.app.vault.read(file));
    if (!c) {
      new import_obsidian2.Notice("That note isn't a builder character.");
      return;
    }
    await this.saveExport(`${c.name}.swrpg.json`, exportJson(c), "application/json");
  }
  /** Download on desktop; on mobile (no downloads) or by setting, write into the export folder. */
  async saveExport(name, text, type) {
    if (!import_obsidian2.Platform.isMobile && !this.opts.exportToVault) {
      download(name, text, type);
      return;
    }
    const folder = (0, import_obsidian2.normalizePath)(this.opts.exportFolder || "SWRPG exports");
    if (!this.app.vault.getFolderByPath(folder)) await this.app.vault.createFolder(folder);
    const path = (0, import_obsidian2.normalizePath)(`${folder}/${name.replace(/[\\/:*?"<>|#^[\]]/g, "")}`);
    const existing = this.app.vault.getFileByPath(path);
    if (existing) await this.app.vault.process(existing, () => text);
    else await this.app.vault.create(path, text);
    new import_obsidian2.Notice(`Saved ${path}`);
  }
  async exportOggDude(file) {
    const c = readCharacter(await this.app.vault.read(file));
    if (!c) {
      new import_obsidian2.Notice("That note isn't a builder character.");
      return;
    }
    if (isNpc(c)) {
      new import_obsidian2.Notice("OggDude's format is for player characters. Export NPCs as Star Wars Adversaries JSON instead.");
      return;
    }
    const { xml, notes } = exportOggDude(c, await this.rules());
    await this.saveExport(`${c.name}.xml`, xml, "application/xml");
    new import_obsidian2.Notice(`Exported ${c.name} as OggDude XML (also imports into RPG Sessions).${notes.length ? `

Not carried over:
\u2022 ${notes.join("\n\u2022 ")}` : ""}`, notes.length ? 15e3 : 5e3);
  }
  // ---------- OggDude datasets ----------
  // Each dataset is a note in `datasetFolder` holding the pack as JSON in a `swrpg-dataset` code block.
  // Notes sync with every method (Obsidian Sync, iCloud, git); extra files in the plugin folder don't.
  datasetPath(name) {
    return (0, import_obsidian2.normalizePath)(`${this.opts.datasetFolder}/${name.replace(/[\\/:*?"<>|#^[\]]+/g, "_")}.md`);
  }
  datasetNote(pack) {
    return [
      "---",
      "swrpg-dataset: true",
      `name: ${JSON.stringify(pack.name)}`,
      `imported: ${JSON.stringify(pack.importedAt)}`,
      "---",
      "```swrpg-dataset",
      JSON.stringify(pack, null, 1),
      "```",
      ""
    ].join("\n");
  }
  /** Imported packs: earlier entries in settings win name clashes; any others in the folder come after, by name. */
  async loadPacks() {
    const folder = this.app.vault.getFolderByPath((0, import_obsidian2.normalizePath)(this.opts.datasetFolder));
    if (!folder) return [];
    const packs = [];
    for (const f of folder.children) {
      if (!(f instanceof import_obsidian2.TFile) || f.extension !== "md") continue;
      const m = /```swrpg-dataset\n([\s\S]*?)\n```/.exec(await this.app.vault.cachedRead(f));
      if (!m) continue;
      try {
        packs.push(JSON.parse(m[1]));
      } catch {
        new import_obsidian2.Notice(`Luck of the Droid: couldn't read dataset ${f.path}.`);
      }
    }
    const rank = (p) => {
      const i = this.opts.datasets.indexOf(p.name);
      return i < 0 ? 1e6 : i;
    };
    return packs.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  }
  async addPack(pack, quiet = false) {
    const folder = (0, import_obsidian2.normalizePath)(this.opts.datasetFolder);
    if (!this.app.vault.getFolderByPath(folder)) await this.app.vault.createFolder(folder);
    const path = this.datasetPath(pack.name);
    const existing = this.app.vault.getFileByPath(path);
    if (existing) await this.app.vault.process(existing, () => this.datasetNote(pack));
    else await this.app.vault.create(path, this.datasetNote(pack));
    if (!this.opts.datasets.includes(pack.name)) this.opts.datasets.push(pack.name);
    await this.saveSettings();
    await this.ensureCompendium(true);
    if (quiet) return;
    new MessageModal(this.app, `Imported \u201C${pack.name}\u201D`, [
      `${pack.specs.length} specialisations, ${pack.talents.length} talents, ${pack.careers.length} careers, ${pack.forcePowers.length} Force powers, ${pack.signatures.length} signature abilities read.`,
      ...this.mergeReport
    ]).open();
  }
  async removePack(name) {
    this.opts.datasets = this.opts.datasets.filter((f2) => f2 !== name);
    const f = this.app.vault.getFileByPath(this.datasetPath(name));
    if (f) await this.app.fileManager.trashFile(f);
    await this.saveSettings();
  }
  /** Older versions kept datasets as JSON files in the plugin folder: move them into dataset notes. */
  async migrateDatasets() {
    const dir = (0, import_obsidian2.normalizePath)(`${this.manifest.dir}/datasets`);
    const ad = this.app.vault.adapter;
    if (!await ad.exists(dir)) return;
    const { files } = await ad.list(dir);
    const tidy = async () => {
      try {
        if (!(await ad.list(dir)).files.length) await ad.rmdir(dir, true);
      } catch {
      }
    };
    if (!files.some((x) => x.endsWith(".json"))) {
      await tidy();
      return;
    }
    const order = [];
    for (const file of files.filter((x) => x.endsWith(".json"))) {
      try {
        const pack = JSON.parse(await ad.read(file));
        if (!this.app.vault.getFileByPath(this.datasetPath(pack.name))) await this.addPack(pack, true);
        order.push(pack.name);
        await ad.remove(file);
      } catch {
        new import_obsidian2.Notice(`Luck of the Droid: couldn't move dataset ${file}.`);
      }
    }
    const byFile = (n) => this.opts.datasets.findIndex((d) => d.replace(/\.json$/, "") === n.replace(/[^\w .()-]+/g, "_"));
    this.opts.datasets = order.sort((a, b) => byFile(a) - byFile(b));
    await this.saveSettings();
    await tidy();
    this.compendium = null;
    new import_obsidian2.Notice(`Luck of the Droid: moved ${order.length} dataset${order.length === 1 ? "" : "s"} into \u201C${this.opts.datasetFolder}\u201D, so they sync to other devices.`);
  }
  /** Pick an OggDude dataset: an exported .zip, or a DataCustom folder. */
  importDatasetPrompt(folder) {
    const input = createEl("input", { attr: folder ? { type: "file", webkitdirectory: "", multiple: "" } : { type: "file", accept: ".zip" } });
    input.onchange = async () => {
      const list = [...input.files ?? []];
      if (!list.length) return;
      try {
        let files;
        let name;
        if (folder) {
          files = await Promise.all(list.filter((f) => f.name.toLowerCase().endsWith(".xml")).map(async (f) => ({ path: f.webkitRelativePath || f.name, text: await f.text() })));
          name = (list[0].webkitRelativePath || "Dataset").split("/")[0];
        } else {
          files = await unzip(await list[0].arrayBuffer());
          name = list[0].name.replace(/\.zip$/i, "").replace(/^SWDataSet-/, "");
        }
        new TextPrompt(this.app, "Name this dataset", "Name", async (n) => {
          const pack = parseDataset(n || name, files);
          if (!pack.specs.length && !pack.forcePowers.length && !pack.signatures.length && !pack.talents.length) {
            new import_obsidian2.Notice("No OggDude data found there.");
            return;
          }
          await this.addPack(pack);
        }, name, "Import").open();
      } catch (e) {
        new import_obsidian2.Notice(`Dataset import failed: ${e.message}`);
      }
    };
    input.click();
  }
  async saveDataPack() {
    await this.ensureCompendium(true);
    const comp = this.fullCompendium;
    const p = (0, import_obsidian2.normalizePath)(`${this.manifest.dir}/${PACK}`);
    await this.app.vault.adapter.write(p, JSON.stringify(comp));
    new import_obsidian2.Notice(`Saved rules data pack to ${p}. Copy the plugin folder into another vault to use the builder without the wiki.`);
  }
};
function download(name, text, type) {
  const a = createEl("a", { attr: { href: URL.createObjectURL(new Blob([text], { type })), download: name } });
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
}
function filterContent(c, homebrew, respec) {
  const f = (a) => homebrew ? a : a.filter((x) => !x.homebrew);
  return {
    ...c,
    species: f(c.species),
    forcePowers: c.forcePowers.filter((p) => p.respec ? respec : homebrew || !p.homebrew),
    signatures: c.signatures.filter((p) => p.respec ? respec : homebrew || !p.homebrew),
    weapons: f(c.weapons),
    armour: f(c.armour),
    gear: f(c.gear),
    attachments: f(c.attachments),
    specs: c.specs.filter((s) => s.respec ? respec : homebrew || !s.homebrew)
  };
}
var ConflictModal = class extends import_obsidian2.Modal {
  constructor(app, name) {
    super(app);
    this.name = name;
  }
  name;
  resolve = () => {
  };
  chosen = false;
  ask() {
    return new Promise((r) => {
      this.resolve = r;
      this.open();
    });
  }
  pick(v) {
    this.chosen = true;
    this.resolve(v);
    this.close();
  }
  onOpen() {
    this.titleEl.setText("The sheet was edited by hand");
    this.contentEl.createEl("p", { text: `Someone changed the generated sheet in \u201C${this.name}\u201D since the builder last wrote it. Saving from the builder replaces the sheet. (Text outside the sheet markers is always kept.)` });
    new import_obsidian2.Setting(this.contentEl).addButton((b) => b.setButtonText("Keep a copy, then update").setCta().onClick(() => this.pick("copy"))).addButton((b) => destructive(b.setButtonText("Overwrite")).onClick(() => this.pick("overwrite"))).addButton((b) => b.setButtonText("Don't save").onClick(() => this.pick("cancel")));
  }
  onClose() {
    if (!this.chosen) this.resolve("cancel");
    this.contentEl.empty();
  }
};
var MessageModal = class extends import_obsidian2.Modal {
  constructor(app, title, lines) {
    super(app);
    this.title = title;
    this.lines = lines;
  }
  title;
  lines;
  onOpen() {
    this.titleEl.setText(this.title);
    const ul = this.contentEl.createEl("ul");
    for (const l of this.lines) ul.createEl("li", { text: l });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var TextPrompt = class extends import_obsidian2.Modal {
  constructor(app, title, label, done, initial = "", cta = "Create") {
    super(app);
    this.title = title;
    this.label = label;
    this.done = done;
    this.initial = initial;
    this.cta = cta;
  }
  title;
  label;
  done;
  initial;
  cta;
  onOpen() {
    this.titleEl.setText(this.title);
    let value = this.initial;
    new import_obsidian2.Setting(this.contentEl).setName(this.label).addText((t) => {
      t.setValue(this.initial);
      t.onChange((v) => value = v);
      t.inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          this.close();
          void this.done(value.trim());
        }
      });
      window.setTimeout(() => t.inputEl.focus(), 0);
    });
    new import_obsidian2.Setting(this.contentEl).addButton((b) => b.setButtonText(this.cta).setCta().onClick(() => {
      this.close();
      void this.done(value.trim());
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var NewNpcModal = class extends import_obsidian2.Modal {
  constructor(app, done) {
    super(app);
    this.done = done;
  }
  done;
  onOpen() {
    this.titleEl.setText("New NPC");
    let name = "", type = "Rival";
    const go = () => {
      this.close();
      void this.done(name.trim(), type);
    };
    new import_obsidian2.Setting(this.contentEl).setName("Name").addText((t) => {
      t.onChange((v) => name = v);
      t.inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") go();
      });
      window.setTimeout(() => t.inputEl.focus(), 0);
    });
    new import_obsidian2.Setting(this.contentEl).setName("Type").setDesc("Minions come in groups; rivals are named mooks; nemeses are full characters with strain.").addDropdown((d) => {
      for (const t of ADVERSARY_TYPES) d.addOption(t, t);
      d.setValue(type).onChange((v) => type = v);
    });
    new import_obsidian2.Setting(this.contentEl).addButton((b) => b.setButtonText("Create").setCta().onClick(go));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var TemplatePicker = class extends import_obsidian2.FuzzySuggestModal {
  constructor(app, list, chosen) {
    super(app);
    this.list = list;
    this.chosen = chosen;
    this.setPlaceholder("Copy which adversary? (vault notes and imported Star Wars Adversaries)");
    this.limit = Math.max(100, list.length);
  }
  list;
  chosen;
  getItems() {
    return this.list;
  }
  getItemText(t) {
    return t.label;
  }
  onChooseItem(t) {
    void this.chosen(t);
  }
};
var SwrpgSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  plugin;
  display() {
    const { containerEl: el } = this;
    const s = this.plugin.opts;
    el.empty();
    new import_obsidian2.Setting(el).setName("Characters folder").setDesc("Where new character notes are created.").addText((t) => t.setValue(s.charactersFolder).onChange(async (v) => {
      s.charactersFolder = v || "Characters";
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("NPC folder").setDesc("Where new NPC (adversary) notes are created.").addText((t) => t.setValue(s.npcFolder).onChange(async (v) => {
      s.npcFolder = v || "Characters/NPCs";
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Adversary notes folder").setDesc("Notes here with an adversary_type property are offered as templates for new NPCs.").addText((t) => t.setValue(s.adversaryFolder).onChange(async (v) => {
      s.adversaryFolder = v || "Adversaries & Creatures";
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Link to rules notes").setDesc("Skills, talents, gear and so on link to their wiki notes. Turn off for sheets you'll share outside this vault.").addToggle((t) => t.setValue(s.links).onChange(async (v) => {
      s.links = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Talent rules text on the sheet").setDesc("Print each talent's full description under its name.").addToggle((t) => t.setValue(s.talentText).onChange(async (v) => {
      s.talentText = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Include homebrew").setDesc("Offer the wiki's community homebrew species, specialisations and gear.").addToggle((t) => t.setValue(s.homebrew).onChange(async (v) => {
      s.homebrew = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Include reSpec specialisations").setDesc("The wiki's \u201C(reSpec)\u201D fan rewrites of official specialisations. Separate from the homebrew switch.").addToggle((t) => t.setValue(s.respec).onChange(async (v) => {
      s.respec = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Enforce talent tree paths").setDesc("Only allow talents next to one you already own. The wiki doesn't record which boxes are actually joined, so this assumes all neighbours are \u2014 turn off for trees with gaps.").addToggle((t) => t.setValue(s.strictTrees).onChange(async (v) => {
      s.strictTrees = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Pay for gear").setDesc("Adding gear deducts its price from the character's credits.").addToggle((t) => t.setValue(s.deductCredits).onChange(async (v) => {
      s.deductCredits = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("OggDude datasets").setHeading().setDesc("Import OggDude Character Generator datasets to add talent tree connections, Force power and signature ability trees, and content the wiki lacks (reSpec, homebrew). Entries matching a vault note only fill gaps; differing ones are added as named variants. Earlier datasets win clashes.");
    for (const file of s.datasets) {
      new import_obsidian2.Setting(el).setName(file).addButton((b) => destructive(b.setButtonText("Remove")).onClick(async () => {
        await this.plugin.removePack(file);
        this.update();
      }));
    }
    const imp = new import_obsidian2.Setting(el).setName("Import a dataset").addButton((b) => b.setButtonText("From .zip").onClick(() => this.plugin.importDatasetPrompt(false)));
    if (!import_obsidian2.Platform.isMobile) imp.addButton((b) => b.setButtonText("From folder").onClick(() => this.plugin.importDatasetPrompt(true)));
    new import_obsidian2.Setting(el).setName("Dataset folder").setDesc("Each imported dataset is a note here, so it syncs to your other devices. Delete a note to remove its dataset.").addText((t) => t.setValue(s.datasetFolder).onChange(async (v) => {
      s.datasetFolder = v || "SWRPG datasets";
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Exports").setHeading();
    if (!import_obsidian2.Platform.isMobile) new import_obsidian2.Setting(el).setName("Save exports into the vault").setDesc("Instead of downloading them. (On mobile, exports always go into the vault.)").addToggle((t) => t.setValue(s.exportToVault).onChange(async (v) => {
      s.exportToVault = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(el).setName("Export folder").addText((t) => t.setValue(s.exportFolder).onChange(async (v) => {
      s.exportFolder = v || "SWRPG exports";
      await this.plugin.saveSettings();
    }));
    if (this.plugin.mergeReport.length) {
      const d = el.createEl("details");
      d.createEl("summary", { text: "Last merge report" });
      const ul = d.createEl("ul");
      for (const l of this.plugin.mergeReport) ul.createEl("li", { text: l });
    }
    new import_obsidian2.Setting(el).setName("Rules folders").setHeading().setDesc("Where the wiki keeps each kind of note. Defaults match the SWRPG wiki vault.");
    for (const key of Object.keys(DEFAULT_FOLDERS)) {
      new import_obsidian2.Setting(el).setName(key).addText((t) => t.setPlaceholder(DEFAULT_FOLDERS[key]).setValue(s.folders[key]).onChange(async (v) => {
        s.folders[key] = v || DEFAULT_FOLDERS[key];
        await this.plugin.saveSettings();
      }));
    }
  }
};
