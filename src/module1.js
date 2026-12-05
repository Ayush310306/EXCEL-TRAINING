const definitions = {
 SUM:['Adds numeric values.','Total calories across meal records.','=SUM(range)','Nutrition!D2:D18','Adds calories across the nutrition records.'],
 AVERAGE:['Calculates the arithmetic mean.','Find average calories per meal.','=AVERAGE(range)','Nutrition!D2:D18','Averages the numeric calorie values.'],
 MIN:['Returns the smallest value.','Find the lowest calorie value.','=MIN(range)','Nutrition!D2:D18','Finds the lowest calorie value.'],
 MAX:['Returns the largest value.','Find the highest calorie value.','=MAX(range)','Nutrition!D2:D18','Finds the highest calorie value.'],
 COUNT:['Counts numeric cells.','Count numeric calorie values.','=COUNT(range)','Nutrition!D2:D18','CAL values are numeric.'],
 COUNTA:['Counts non-empty cells.','Count customer names.','=COUNTA(range)','Customer Master!D2:D13','Counts populated customer names.'],
 IF:['Returns one result when a condition is true and another when false.','Label a CAT value.','=IF(test,value_if_true,value_if_false)','Customer Master!L2','Labels larger portion categories.'],
 AND:['Returns TRUE when all conditions are true.','Check Active and V status.','=AND(condition1,condition2)','Customer Master!B2:F2','Both customer conditions must be true.'],
 OR:['Returns TRUE when at least one condition is true.','Check PF or CS diet on a menu row.','=OR(condition1,condition2)','Menu!C2','Either diet condition can be true.'],
 SUMIF:['Adds values matching one condition.','Total CAT for V customers.','=SUMIF(criteria_range,criteria,sum_range)','Customer Master!F2:L13','Adds CAT only for vegetarian customers.'],
 SUMIFS:['Adds values matching multiple conditions.','Total CAT for Active V customers.','=SUMIFS(sum_range,criteria_range1,criteria1,...)','Customer Master!B2:L13','Applies Status and V/NV conditions.'],
 COUNTIF:['Counts cells matching one condition.','Count Keto dishes on the menu.','=COUNTIF(range,criteria)','Menu!C2:C127','Counts Keto diet records.'],
 COUNTIFS:['Counts rows matching multiple conditions.','Count Active NV customers.','=COUNTIFS(range1,criteria1,range2,criteria2)','Customer Master!B2:F13','Counts records matching both criteria.'],
 AVERAGEIF:['Averages values matching one condition.','Average CAT for Keto customers.','=AVERAGEIF(criteria_range,criteria,average_range)','Customer Master!K2:L13','Averages CAT only for Keto customers.'],
 VLOOKUP:['Looks up a value in the first column of a table.','Find the diet for CL001.','=VLOOKUP(lookup,table,column,FALSE)','Customer Master!C2:K13','Returns the Diet field for the matching Client ID.'],
 XLOOKUP:['Looks up a value and returns a matching result.','Find a meal instruction from a customer name.','=XLOOKUP(lookup,lookup_range,result_range)','Meal Details!A2:K13','Returns the 1 Day Instruction for a matching name.'],
 INDEX:['Returns a value at a position in a range.','Return the first dish name.','=INDEX(range,row_number)','Menu!F2:F127','Returns the dish at the requested position.'],
 MATCH:['Returns the position of a lookup value.','Find the position of Kabir Gupta.','=MATCH(lookup,range,0)','Meal Details!A2:A13','Returns the exact-match position.'],
 IFERROR:['Returns a fallback result when a formula errors.','Handle a missing customer in Meal Details.','=IFERROR(value,value_if_error)','Meal Details!A2:K13','Shows a friendly result when a customer is not found.']
};
export const FN=Object.keys(definitions);
export const LN=Object.fromEntries(Object.entries(definitions).map(([fn,[c,w,s,r,h]])=>[fn,{c,w,s,h,a:[['range',r]],lvl:FN.indexOf(fn)<6?1:FN.indexOf(fn)<14?2:3,d:['Summary',`=${fn}(${r})`]}]));
export const EX1=[];
