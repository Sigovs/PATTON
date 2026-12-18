let multisearch = false,
next_search = [],
curr_page = 1,
loadnext = false,
orderby = '',
ranges_fields = ['year'],
slider_fields = [],
from_to_fields = [],
goToPage = () => {

	var loc = '';
	var new_hash = '';

	if (document.getElementById("stock") && $('#stock').val().length > 1 ) {
		loc = all_page_name +'?stockno='+ $('#stock').val();
		location.href = loc;
		return;
	}

	for(var n in searchFilter){
		if (n == 'type')
			continue;
		if (typeof(searchFilter[n]) == "object") {
			new_hash += n +'=['+ encodeURIComponent(searchFilter[n][0]) +']&';
		} else if (typeof(searchFilter[n]) == "string" && searchFilter[n]!="") {
			new_hash += n +'='+ encodeURIComponent(searchFilter[n]) +'&';
		}
	}

	var loc_tion = window.location.href;
	if( new_hash.length > 1) 
        new_hash = "?"+ new_hash;

	if ( searchFilter['type'] == "used" ) 
        loc = used_page_name;
	else if( searchFilter['type'] == "new" ) 
        loc = new_page_name;
	else if( searchFilter['type'] == "certified" ) 
        loc = certified_page_name;
	else  
        loc = all_page_name;

	location.href = loc + new_hash;
},
clearSearch = () => {
	searchFilter = [];
	getSearchResults();
},
adjustSearchFields = () => {
	for(var f=0; f<fields.length; f++){
		var cur_field = fields[f];

		if(ranges_fields.includes(cur_field))
            sliderDisplay(cur_field, searchFilter[cur_field], next_search[cur_field]);

		else if( typeof next_search[cur_field] != "undefined") {
			$('#'+ cur_field).empty();
			$("#"+ cur_field).parent().find("span").text(
                typeof searchFilter[cur_field] == 'undefined' 
                ? cur_field 
                : searchFilter[cur_field]
            );

			for (var fld in next_search[cur_field]) {
				$('#'+ cur_field).append(
                    $('<div class="elm" onclick="'+"setSearchBy('"+cur_field+"','"+ next_search[cur_field][fld] +''.toLowerCase() +"'"+')"'+'>'+ next_search[cur_field][fld] +'</div>')
                );
			}

		} else
            $('#'+ cur_field).empty();
	}
};
