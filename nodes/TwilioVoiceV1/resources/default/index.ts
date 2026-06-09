import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Delete Archived Call",
					"value": "Delete Archived Call",
					"action": "Delete Archived Call",
					"description": "Delete an archived call record from Bulk Export. Note: this does not also delete the record from the Voice API.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Archives/{{$parameter[\"Date\"]}}/Calls/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Byoc Trunk",
					"value": "List Byoc Trunk",
					"action": "List Byoc Trunk",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ByocTrunks"
						}
					}
				},
				{
					"name": "Create Byoc Trunk",
					"value": "Create Byoc Trunk",
					"action": "Create Byoc Trunk",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ByocTrunks"
						}
					}
				},
				{
					"name": "Delete Byoc Trunk",
					"value": "Delete Byoc Trunk",
					"action": "Delete Byoc Trunk",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/ByocTrunks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Byoc Trunk",
					"value": "Fetch Byoc Trunk",
					"action": "Fetch Byoc Trunk",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ByocTrunks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Byoc Trunk",
					"value": "Update Byoc Trunk",
					"action": "Update Byoc Trunk",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ByocTrunks/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Connection Policy",
					"value": "List Connection Policy",
					"action": "List Connection Policy",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ConnectionPolicies"
						}
					}
				},
				{
					"name": "Create Connection Policy",
					"value": "Create Connection Policy",
					"action": "Create Connection Policy",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ConnectionPolicies"
						}
					}
				},
				{
					"name": "List Connection Policy Target",
					"value": "List Connection Policy Target",
					"action": "List Connection Policy Target",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"ConnectionPolicySid\"]}}/Targets"
						}
					}
				},
				{
					"name": "Create Connection Policy Target",
					"value": "Create Connection Policy Target",
					"action": "Create Connection Policy Target",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"ConnectionPolicySid\"]}}/Targets"
						}
					}
				},
				{
					"name": "Delete Connection Policy Target",
					"value": "Delete Connection Policy Target",
					"action": "Delete Connection Policy Target",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"ConnectionPolicySid\"]}}/Targets/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Connection Policy Target",
					"value": "Fetch Connection Policy Target",
					"action": "Fetch Connection Policy Target",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"ConnectionPolicySid\"]}}/Targets/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Connection Policy Target",
					"value": "Update Connection Policy Target",
					"action": "Update Connection Policy Target",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"ConnectionPolicySid\"]}}/Targets/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Delete Connection Policy",
					"value": "Delete Connection Policy",
					"action": "Delete Connection Policy",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Connection Policy",
					"value": "Fetch Connection Policy",
					"action": "Fetch Connection Policy",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Connection Policy",
					"value": "Update Connection Policy",
					"action": "Update Connection Policy",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/ConnectionPolicies/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Create Dialing Permissions Country Bulk Update",
					"value": "Create Dialing Permissions Country Bulk Update",
					"action": "Create Dialing Permissions Country Bulk Update",
					"description": "Create a bulk update request to change voice dialing country permissions of one or more countries identified by the corresponding [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/DialingPermissions/BulkCountryUpdates"
						}
					}
				},
				{
					"name": "List Dialing Permissions Country",
					"value": "List Dialing Permissions Country",
					"action": "List Dialing Permissions Country",
					"description": "Retrieve all voice dialing country permissions for this account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/DialingPermissions/Countries"
						}
					}
				},
				{
					"name": "Fetch Dialing Permissions Country",
					"value": "Fetch Dialing Permissions Country",
					"action": "Fetch Dialing Permissions Country",
					"description": "Retrieve voice dialing country permissions identified by the given ISO country code",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/DialingPermissions/Countries/{{$parameter[\"IsoCode\"]}}"
						}
					}
				},
				{
					"name": "List Dialing Permissions Hrs Prefixes",
					"value": "List Dialing Permissions Hrs Prefixes",
					"action": "List Dialing Permissions Hrs Prefixes",
					"description": "Fetch the high-risk special services prefixes from the country resource corresponding to the [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/DialingPermissions/Countries/{{$parameter[\"IsoCode\"]}}/HighRiskSpecialPrefixes"
						}
					}
				},
				{
					"name": "List Ip Record",
					"value": "List Ip Record",
					"action": "List Ip Record",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/IpRecords"
						}
					}
				},
				{
					"name": "Create Ip Record",
					"value": "Create Ip Record",
					"action": "Create Ip Record",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/IpRecords"
						}
					}
				},
				{
					"name": "Delete Ip Record",
					"value": "Delete Ip Record",
					"action": "Delete Ip Record",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/IpRecords/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Ip Record",
					"value": "Fetch Ip Record",
					"action": "Fetch Ip Record",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/IpRecords/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Ip Record",
					"value": "Update Ip Record",
					"action": "Update Ip Record",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/IpRecords/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Dialing Permissions Settings",
					"value": "Fetch Dialing Permissions Settings",
					"action": "Fetch Dialing Permissions Settings",
					"description": "Retrieve voice dialing permissions inheritance for the sub-account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Settings"
						}
					}
				},
				{
					"name": "Update Dialing Permissions Settings",
					"value": "Update Dialing Permissions Settings",
					"action": "Update Dialing Permissions Settings",
					"description": "Update voice dialing permissions inheritance for the sub-account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Settings"
						}
					}
				},
				{
					"name": "List Source Ip Mapping",
					"value": "List Source Ip Mapping",
					"action": "List Source Ip Mapping",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/SourceIpMappings"
						}
					}
				},
				{
					"name": "Create Source Ip Mapping",
					"value": "Create Source Ip Mapping",
					"action": "Create Source Ip Mapping",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/SourceIpMappings"
						}
					}
				},
				{
					"name": "Delete Source Ip Mapping",
					"value": "Delete Source Ip Mapping",
					"action": "Delete Source Ip Mapping",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/SourceIpMappings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Source Ip Mapping",
					"value": "Fetch Source Ip Mapping",
					"action": "Fetch Source Ip Mapping",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/SourceIpMappings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Source Ip Mapping",
					"value": "Update Source Ip Mapping",
					"action": "Update Source Ip Mapping",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/SourceIpMappings/{{$parameter[\"Sid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/Archives/{Date}/Calls/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Archived Call"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "Date",
			"required": true,
			"description": "The date of the Call in UTC.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Archived Call"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided Call SID that uniquely identifies the Call resource to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Archived Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Archived Call"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ByocTrunks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ByocTrunks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ByocTrunks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/ByocTrunks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the BYOC Trunk resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ByocTrunks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the BYOC Trunk resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ByocTrunks/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the BYOC Trunk resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ByocTrunks/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Byoc Trunk"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ConnectionPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Connection Policy Sid",
			"name": "ConnectionPolicySid",
			"required": true,
			"description": "The SID of the Connection Policy from which to read the Targets.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Connection Policy Sid",
			"name": "ConnectionPolicySid",
			"required": true,
			"description": "The SID of the Connection Policy that owns the Target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Connection Policy Sid",
			"name": "ConnectionPolicySid",
			"required": true,
			"description": "The SID of the Connection Policy that owns the Target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Target resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Connection Policy Sid",
			"name": "ConnectionPolicySid",
			"required": true,
			"description": "The SID of the Connection Policy that owns the Target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Target resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Connection Policy Sid",
			"name": "ConnectionPolicySid",
			"required": true,
			"description": "The SID of the Connection Policy that owns the Target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Target resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{ConnectionPolicySid}/Targets/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy Target"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/ConnectionPolicies/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Connection Policy resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/ConnectionPolicies/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Connection Policy resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string that we created to identify the Connection Policy resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/ConnectionPolicies/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/DialingPermissions/BulkCountryUpdates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dialing Permissions Country Bulk Update"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/DialingPermissions/BulkCountryUpdates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dialing Permissions Country Bulk Update"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dialing Permissions Country Bulk Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/DialingPermissions/Countries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Iso Code",
			"name": "IsoCode",
			"description": "Filter to retrieve the country permissions by specifying the [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "IsoCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Continent",
			"name": "Continent",
			"description": "Filter to retrieve the country permissions by specifying the continent",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Continent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"description": "Filter the results by specified [country codes](https://www.itu.int/itudoc/itu-t/ob-lists/icc/e164_763.html)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CountryCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Low Risk Numbers Enabled",
			"name": "LowRiskNumbersEnabled",
			"description": "Filter to retrieve the country permissions with dialing to low-risk numbers enabled. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "LowRiskNumbersEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "High Risk Special Numbers Enabled",
			"name": "HighRiskSpecialNumbersEnabled",
			"description": "Filter to retrieve the country permissions with dialing to high-risk special service numbers enabled. Can be: `true` or `false`",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "HighRiskSpecialNumbersEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "High Risk Tollfraud Numbers Enabled",
			"name": "HighRiskTollfraudNumbersEnabled",
			"description": "Filter to retrieve the country permissions with dialing to high-risk [toll fraud](https://www.twilio.com/learn/voice-and-video/toll-fraud) numbers enabled. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "HighRiskTollfraudNumbersEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/DialingPermissions/Countries/{IsoCode}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Iso Code",
			"name": "IsoCode",
			"required": true,
			"description": "The [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the DialingPermissions Country resource to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Dialing Permissions Country"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/DialingPermissions/Countries/{IsoCode}/HighRiskSpecialPrefixes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "Iso Code",
			"name": "IsoCode",
			"required": true,
			"description": "The [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) to identify the country permissions from which high-risk special service number prefixes are fetched",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dialing Permissions Hrs Prefixes"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/IpRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Ip Record"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Record"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpRecords<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Record"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/IpRecords/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Record"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/IpRecords/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Ip Record"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpRecords/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Ip Record"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/IpRecords/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Ip Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Ip Record"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Dialing Permissions Settings"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Dialing Permissions Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dialing Permissions Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dialing Permissions Settings"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dialing Permissions Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/SourceIpMappings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SourceIpMappings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SourceIpMappings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/SourceIpMappings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/SourceIpMappings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SourceIpMappings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IP Record resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/SourceIpMappings/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Ip Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Source Ip Mapping"
					]
				}
			}
		},
];
