import Primary from '../layouts/Primary'
import {borrowRouters} from "./borrows"
import {loanRouters} from "./loan"
import {investRouters} from "./invest"
import {referralRouters} from "./referral"
import {membershipRouters} from "./membership"
import {paydayRouters} from "./payday"
import {personalRouters} from "./personal"
import {profileScoringRouters} from "./profileScoring"
import {userRouters} from "./user"
import {dashboardRouters} from "./dashboard"
import {backgroundRouters} from "./background"
import {administrationRouters} from "./administration"
import {pawnInterestRateRouters} from "./pawInterestRate"
import {purchasingInterestRateRouters} from "./purchasingInterestRate"
import {assignLoanOfficerRouters} from "@/routers/assignLoanOfficer"

export const pagesRouter = {
  path: '/admin',
  name: 'primary',
  component: Primary,
  redirect: 'dashboard',
  children: [
    dashboardRouters,
    borrowRouters,
    loanRouters,
    investRouters,
    referralRouters,
    membershipRouters,
    paydayRouters,
    personalRouters,
    profileScoringRouters,
    userRouters,
    backgroundRouters,
    administrationRouters,
    pawnInterestRateRouters,
    purchasingInterestRateRouters,
    assignLoanOfficerRouters,
  ]
}
