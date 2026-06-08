import type { INodeProperties } from 'n8n-workflow';

export const selectedHtmlDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					]
				}
			},
			"options": [
				{
					"name": "Get Selected",
					"value": "Get Selected",
					"action": "HTML of a selected page area by URL and CSS selector",
					"description": "Returns just HTML on success, JSON on error",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/selected"
						}
					}
				},
				{
					"name": "Get Selected Multiple",
					"value": "Get Selected Multiple",
					"action": "HTML of multiple page areas by URL and CSS selectors",
					"description": "Always returns JSON",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/selected-multiple"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /selected",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Selector",
			"name": "selector",
			"description": "CSS selector (null by default, returns whole page HTML)",
			"default": "h1",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "selector",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"required": true,
			"description": "URL of the target page",
			"default": "https://example.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Headers",
			"name": "headers",
			"description": "HTTP headers to pass to the target page. Can be specified either via a nested query parameter (...&headers[One]=value1&headers=[Another]=value2) or as a JSON encoded object (...&headers={\"One\": \"value1\", \"Another\": \"value2\"})",
			"default": "{\"Cookie\":\"session=some_id\"}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "headers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"description": "Maximum processing time in ms. Increase it in case of timeout errors (10000 by default, maximum is 30000)",
			"default": 10000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Js",
			"name": "js",
			"description": "Execute on-page JavaScript using a headless browser (true by default)",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "js",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Js Timeout",
			"name": "js_timeout",
			"description": "Maximum JavaScript rendering time in ms. Increase it in case if you see a loading indicator instead of data on the target page.",
			"default": 2000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "js_timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Proxy",
			"name": "proxy",
			"description": "Type of proxy, use residential proxies if your site restricts traffic from datacenters (datacenter by default). Note that residential proxy requests are more expensive than datacenter, see the pricing page for details.",
			"default": "datacenter",
			"type": "options",
			"options": [
				{
					"name": "Datacenter",
					"value": "datacenter"
				},
				{
					"name": "Residential",
					"value": "residential"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "proxy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Country of the proxy to use (US by default). Only available on Startup and Custom plans.",
			"default": "us",
			"type": "options",
			"options": [
				{
					"name": "Us",
					"value": "us"
				},
				{
					"name": "Gb",
					"value": "gb"
				},
				{
					"name": "De",
					"value": "de"
				},
				{
					"name": "It",
					"value": "it"
				},
				{
					"name": "Fr",
					"value": "fr"
				},
				{
					"name": "Ca",
					"value": "ca"
				},
				{
					"name": "Es",
					"value": "es"
				},
				{
					"name": "Ru",
					"value": "ru"
				},
				{
					"name": "Jp",
					"value": "jp"
				},
				{
					"name": "Kr",
					"value": "kr"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"description": "Type of device emulation.",
			"default": "desktop",
			"type": "options",
			"options": [
				{
					"name": "Desktop",
					"value": "desktop"
				},
				{
					"name": "Mobile",
					"value": "mobile"
				},
				{
					"name": "Tablet",
					"value": "tablet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "device",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Error On 404",
			"name": "error_on_404",
			"description": "Return error on 404 HTTP status on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_404",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Error On Redirect",
			"name": "error_on_redirect",
			"description": "Return error on redirect on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_redirect",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected"
					]
				}
			}
		},
		{
			"displayName": "GET /selected-multiple",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Selectors",
			"name": "selectors",
			"description": "Multiple CSS selectors (null by default, returns whole page HTML)",
			"default": [
				"h1"
			],
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "selectors",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"required": true,
			"description": "URL of the target page",
			"default": "https://example.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Headers",
			"name": "headers",
			"description": "HTTP headers to pass to the target page. Can be specified either via a nested query parameter (...&headers[One]=value1&headers=[Another]=value2) or as a JSON encoded object (...&headers={\"One\": \"value1\", \"Another\": \"value2\"})",
			"default": "{\"Cookie\":\"session=some_id\"}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "headers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"description": "Maximum processing time in ms. Increase it in case of timeout errors (10000 by default, maximum is 30000)",
			"default": 10000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Js",
			"name": "js",
			"description": "Execute on-page JavaScript using a headless browser (true by default)",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "js",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Js Timeout",
			"name": "js_timeout",
			"description": "Maximum JavaScript rendering time in ms. Increase it in case if you see a loading indicator instead of data on the target page.",
			"default": 2000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "js_timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Proxy",
			"name": "proxy",
			"description": "Type of proxy, use residential proxies if your site restricts traffic from datacenters (datacenter by default). Note that residential proxy requests are more expensive than datacenter, see the pricing page for details.",
			"default": "datacenter",
			"type": "options",
			"options": [
				{
					"name": "Datacenter",
					"value": "datacenter"
				},
				{
					"name": "Residential",
					"value": "residential"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "proxy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Country of the proxy to use (US by default). Only available on Startup and Custom plans.",
			"default": "us",
			"type": "options",
			"options": [
				{
					"name": "Us",
					"value": "us"
				},
				{
					"name": "Gb",
					"value": "gb"
				},
				{
					"name": "De",
					"value": "de"
				},
				{
					"name": "It",
					"value": "it"
				},
				{
					"name": "Fr",
					"value": "fr"
				},
				{
					"name": "Ca",
					"value": "ca"
				},
				{
					"name": "Es",
					"value": "es"
				},
				{
					"name": "Ru",
					"value": "ru"
				},
				{
					"name": "Jp",
					"value": "jp"
				},
				{
					"name": "Kr",
					"value": "kr"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"description": "Type of device emulation.",
			"default": "desktop",
			"type": "options",
			"options": [
				{
					"name": "Desktop",
					"value": "desktop"
				},
				{
					"name": "Mobile",
					"value": "mobile"
				},
				{
					"name": "Tablet",
					"value": "tablet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "device",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Error On 404",
			"name": "error_on_404",
			"description": "Return error on 404 HTTP status on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_404",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Error On Redirect",
			"name": "error_on_redirect",
			"description": "Return error on redirect on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_redirect",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Selected HTML"
					],
					"operation": [
						"Get Selected Multiple"
					]
				}
			}
		},
];
